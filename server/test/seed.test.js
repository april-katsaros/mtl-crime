import sinon from 'sinon';
import { expect } from 'chai';

import { db } from '../db/db.js';

const importSeed = async () => await import('../utils/seed.js');

describe('Seed Script', () => {
  let connectStub; let setCollectionStub; let countStub; let dropStub; let insertStub; let closeStub;

  beforeEach(() => {
    connectStub = sinon.stub(db, 'connect').resolves();
    setCollectionStub = sinon.stub(db, 'setCollection').resolves();
    countStub = sinon.stub(db.collection ?? {}, 'countDocuments').returns(0);
    dropStub = sinon.stub(db, 'dropCollection').resolves();
    insertStub = sinon.stub(db, 'insertMany').resolves(123);
    closeStub = sinon.stub(db, 'close').resolves();
  });

  afterEach(() => {
    sinon.restore();
  });

  it('should connect, set collection, and insert crimes', async () => {
    await importSeed();

    sinon.assert.calledOnce(connectStub);
    sinon.assert.calledOnce(setCollectionStub);
    sinon.assert.calledOnce(insertStub);

    expect(insertStub.calledWith(sinon.match.array)).to.be.true;
  });
});
