/* global describe, it, before, after */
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
    const res = await request(app).get('/v1/crimes');
    expect(res.status).to.equal(200);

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

    const res = await request(app).get('/v1/crimes');
    expect(res.status).to.equal(500);

    expect(res.body).to.have.property('code', 500);
    expect(res.body).to.have.property('message');
  });
});
