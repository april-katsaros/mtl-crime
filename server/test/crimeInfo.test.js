/* global describe, it, before, after, beforeEach, afterEach */
import request from 'supertest';
import * as chai from 'chai';
const expect = chai.expect;
import sinon from 'sinon';
import app from '../server.mjs';
import { db } from '../db/db.js';
import { ObjectId } from 'mongodb';

describe('Crime Info', () => {
  let selectManyStub;

  before(() => {
    selectManyStub = sinon.stub(db, 'selectMany').resolves([
      {
        _id: new ObjectId('0123456789ABCDEF01234567'),
        city: 'Montreal',
        neighbourhood: 'Plateau',
        latitude: '45.52',
        longitude: '-73.57',
      },
      {
        _id: new ObjectId('abcdef012345678901234567'),
        city: 'Montreal',
        neighbourhood: 'Saint Laurent',
        latitude: '45.52',
        longitude: '-73.57',
      },
    ]);
  });

  after(() => {
    selectManyStub.restore();
  });

  it('should return 200 and array of crimes', async () => {
    const res = await request(app).get('/api/v1/crimes');
    expect(res.status).to.equal(200);

    expect(res.body).to.have.property('total').that.is.a('number');
    expect(res.body).to.have.property('offset').that.is.a('number');
    expect(res.body).to.have.property('limit').that.is.a('number');

    expect(res.body).to.have.property('crimes');
    expect(res.body.crimes).to.be.an('array');
    expect(res.body.crimes[0]).to.include.keys(
      '_id',
      'city',
      'neighbourhood',
      'latitude',
      'longitude'
    );
    sinon.assert.calledOnce(selectManyStub);
  });
  it('should handle DB errors gracefully', async () => {
    selectManyStub.rejects(new Error('DB failure'));

    const res = await request(app).get('/api/v1/crimes');
    expect(res.status).to.equal(500);

    expect(res.body).to.have.property('code', 500);
    expect(res.body).to.have.property('message');
  });
});

describe('GET /:id', () => {
  let findOneStub;

  beforeEach(() => {
    findOneStub = sinon.stub(db, 'findOne').resolves({
      '_id': '68fe9a5a594dd521fa0e5030',
      'category': 'Motor vehicle theft',
      'date': '2020-10-08',
      'postal_code': 'H1Z 2S1',
      'city': 'MONTREAL',
      'neighbourhood': 'Saint-Michel',
      'year': '2020',
      'longitude': '-73.612',
      'latitude': '45.56'
    });
  });
  afterEach(() => {
    findOneStub.restore();
  });

  it('should return object with id 68fe9a5a594dd521fa0e5030', async () => {
    const URI = '/api/v1/crimes/68fe9a5a594dd521fa0e5030';
    const res = await request(app).get(URI);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('crime');
    expect(res.body.crime).to.be.an('object');
    expect(res.body.crime).to.deep.equal(
      {
        '_id': '68fe9a5a594dd521fa0e5030',
        'category': 'Motor vehicle theft',
        'date': '2020-10-08',
        'postal_code': 'H1Z 2S1',
        'city': 'MONTREAL',
        'neighbourhood': 'Saint-Michel',
        'year': '2020',
        'longitude': '-73.612',
        'latitude': '45.56'
      },
    );
    sinon.assert.calledOnce(findOneStub);
  });

  it('should not be found', async () => {
    findOneStub.returns(null);

    const res = await request(app).get('/api/v1/crimes/61fe9a5a594dd521fa0e5030');
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property('code', 404);
    expect(res.body).to.have.property('message',
      'Crime with id 61fe9a5a594dd521fa0e5030 not found');
  });
});

describe('GET /stats', () => {
  let aggregateStub;

  beforeEach(() => {
    aggregateStub = sinon.stub(db, 'aggregate').resolves({
      total: 100,
      offset: 0,
      limit: 250,
      data: [
        { _id: 'MONTREAL', count: 50 },
        { _id: 'LASSALLE', count: 50 }
      ]
    });
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should return code 400 and message Invalid operation', async () => {
    const res = await request(app).get('/api/v1/crimes/stats?operation=sum&groupByField=city');
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('code', 400);
    expect(res.body).to.have.property('message', 'Invalid operation');
  });

  it('should return code 400 and message Invalid field', async () => {
    const res = await request(app).get('/api/v1/crimes/stats?operation=count&groupByField=date');
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('code', 400);
    expect(res.body).to.have.property('message', 'Invalid field');
  });

  it('should return stats grouped by city with operation count', async () => {
    const res = await request(app).get('/api/v1/crimes/stats?operation=count&groupByField=city');

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('total', 100);
    expect(res.body).to.have.property('offset', 0);
    expect(res.body).to.have.property('limit', 250);
    expect(res.body).to.have.property('stats').that.is.an('array');

    expect(res.body.stats[0]).to.deep.equal({ _id: 'MONTREAL', count: 50 });
    expect(res.body.stats[1]).to.deep.equal({ _id: 'LASSALLE', count: 50 });

    sinon.assert.calledOnceWithExactly(aggregateStub, 'city', 'count', 250, 0);
  });

  it('should handle custom limit and offset', async () => {
    aggregateStub.resolves({
      total: 100,
      offset: 20,
      limit: 10,
      data: [] 
    });

    /* eslint-disable max-len */
    const res = await request(app).get('/api/v1/crimes/stats?operation=count&groupByField=category&limit=10&offset=20');

    expect(res.status).to.equal(200);
    expect(res.body).to.include.keys(['total', 'offset', 'limit', 'stats']);
    expect(res.body.limit).to.equal(10);
    expect(res.body.offset).to.equal(20);

    sinon.assert.calledOnceWithExactly(aggregateStub, 'category', 'count', 10, 20);
  });
  it('should return an empty data array if db returns none', async () => {
    aggregateStub.resolves({
      total: 0,
      offset: 0,
      limit: 250,
      data: []
    });

    const res = await request(app).get('/api/v1/crimes/stats?operation=count&groupByField=neighbourhood');

    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('total', 0);
    expect(res.body.stats).to.be.an('array').that.is.empty;
  });
});

describe('GET /neighbourhood/:neighbourhood', () => {
  let findManyStub;

  beforeEach(() => {
    findManyStub = sinon.stub(db, 'findMany').resolves({
      data: [
        {
          '_id': '691796325bc2857245ae14c8',
          'category': 'Motor vehicle theft',
          'date': '2020-10-08',
          'postal_code': 'H1Z 2S1',
          'city': 'MONTREAL',
          'neighbourhood': 'Saint-Michel',
          'year': '2020',
          'longitude': '-73.612',
          'latitude': '45.56',
          'incidents': '1'
        },
        {
          '_id': '691796325bc2857245ae14ec',
          'category': 'Mischief',
          'date': '2020-10-09',
          'postal_code': 'H1Z 3E3',
          'city': 'MONTREAL',
          'neighbourhood': 'Saint-Michel',
          'year': '2020',
          'longitude': '-73.609',
          'latitude': '45.564',
          'incidents': '1'
        }
      ]
    });
  });
  afterEach(() => {
    findManyStub.restore();
  });

  it('should return objects in neighbourhood Saint-Michel', async () => {
    const URI = '/api/v1/crimes/neighbourhood/Saint-Michel';
    const res = await request(app).get(URI);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('crimes');
    expect(res.body.crimes[0]).to.include.keys(
      '_id',
      'category',
      'date',
      'postal_code',
      'city',
      'neighbourhood',
      'year',
      'longitude',
      'latitude',
      'incidents'
    );
    sinon.assert.calledOnce(findManyStub);
  });

  it('should not be found', async () => {
    findManyStub.returns({data: []});

    const res = await request(app).get('/api/v1/crimes/neighbourhood/blah');
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property('code', 404);
    expect(res.body).to.have.property('message',
      'Crime in neighbourhood blah not found');
  });
});