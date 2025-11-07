'use strict';

const AWS = require('aws-sdk');
const { randomUUID } = require('crypto');

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const insertItem = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');

    if (!body.item) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Missing item in request body' }),
      };
    }

    const newItem = {
      id: randomUUID(),
      item: body.item,
      createdAt: new Date().toISOString(),
      itemStatus: false,
    };

    await dynamoDB
      .put({
        TableName: 'ItemTableNew',
        Item: newItem,
      })
      .promise();

    return {
      statusCode: 200,
      body: JSON.stringify(newItem),
    };
  } catch (error) {
    console.error('Error inserting item:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error creating item' }),
    };
  }
};

module.exports = {
  handler: insertItem,
};
