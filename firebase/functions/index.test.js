const firebaseFunctionsTest = require('firebase-functions-test');

const testEnv = firebaseFunctionsTest({
  projectId: 'idbridge-test',
});

describe('Firebase Cloud Functions', () => {
  afterAll(() => {
    testEnv.cleanup();
  });

  describe('enrolCitizen', () => {
    it('rejects unauthenticated requests', async () => {
      const wrapped = testEnv.wrap(require('./index').enrolCitizen);
      await expect(wrapped({}, { auth: null })).rejects.toThrow('unauthenticated');
    });

    it('rejects non-officer roles', async () => {
      const wrapped = testEnv.wrap(require('./index').enrolCitizen);
      await expect(
        wrapped(
          { nationalId: '63-1234567A89', fullName: 'Test Citizen', dateOfBirth: '2000-01-01', phoneNumber: '+263771234567', biometricHash: 'hash123' },
          { auth: { uid: 'test-uid' }, data: {} }
        )
      ).rejects.toThrow('permission-denied');
    });
  });

  describe('handleUSSD', () => {
    it('returns main menu on empty input', () => {
      const wrapped = testEnv.wrap(require('./index').handleUSSD);
      const req = { body: { sessionId: '123', serviceCode: '*123#', phoneNumber: '+263771234567', text: '' } };
      const res = { send: jest.fn(), set: jest.fn() };

      wrapped(req, res);
      expect(res.send).toHaveBeenCalledWith(expect.stringContaining('CON'));
    });

    it('returns credential selection for option 1', () => {
      const wrapped = testEnv.wrap(require('./index').handleUSSD);
      const req = { body: { sessionId: '123', serviceCode: '*123#', phoneNumber: '+263771234567', text: '1' } };
      const res = { send: jest.fn(), set: jest.fn() };

      wrapped(req, res);
      expect(res.send).toHaveBeenCalledWith(expect.stringContaining('Select Credential'));
    });
  });
});
