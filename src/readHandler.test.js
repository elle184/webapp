import { test } from 'node:test';
import { readHandler } from './readHandler';
import { equal } from 'assert';
import fs from 'fs/promises';

const createMockResponse = (testCtx) => ({
    writeHead: testCtx.mock.fn(),
    setHeader: testCtx.mock.fn(),
    write: testCtx.mock.fn(),
    end: testCtx.mock.fn()
});

/**
 * In this test case I will use a AAA pattern to build unit testing.
 */
test('readHandler test', async (testCtx) => {
    //Arrange - Set up the test
    const request = {};

    //Test the successful outcome
    await testCtx.test("Successfully reads file", async (innerCtx) => {
        //Arrange - Set up the test
        const data = "json-data";
        innerCtx.mock.method(fs, "readFile", async () => data);
        const response = createMockResponse(innerCtx);

        //Act - Perform the test
        await readHandler(request, response);

        //Assert - Verify the results
        equal(response.setHeader.mock.calls[0].arguments[0], "Content-Type");
        equal(response.setHeader.mock.calls[0].arguments[1], "application/json");
        equal(response.write.mock.calls[0].arguments[0], data);
        equal(response.end.mock.callCount(), 1);
    });

    //Test the failure outcome
    await testCtx.test("Handles error reading file", async (innerCtx) => {
        //Arrange - Set up the test
        innerCtx.mock.method(fs, "readFile", () => Promise.reject("file error"));
        const response = createMockResponse(innerCtx);

        //Act - Perform the test
        await readHandler(request, response);

        //Assert - Verify the results
        equal(response.writeHead.mock.calls[0].arguments[0], 500);
        equal(response.end.mock.callCount(), 1);
    });
});