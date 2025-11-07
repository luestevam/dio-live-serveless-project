'use strict';

const AWS = require('aws-sdk');
const updateItem = async (event) => {
  const { itemStatus } = JSON.parse(event.body || '{}');
  const { id } = event.pathParameters || {};
  const dynamoDB = new AWS.DynamoDB.DocumentClient();

  if (!id) {
    return {
      statusCode: 400,
      body: JSON.stringify({ message: 'Missing id path parameter' }),
    };
  }

  const params = {
    TableName: 'ItemTableNew',
    Key: { id },
    UpdateExpression: 'set itemStatus = :itemStatus',
    ExpressionAttributeValues: { ':itemStatus': itemStatus },
    ReturnValues: 'ALL_NEW',
  };

  try {
    const result = await dynamoDB.update(params).promise();
    return {
      statusCode: 200,
      body: JSON.stringify(result.Attributes),
    };
  } catch (error) {
    console.error('Error updating item:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error updating item' }),
    };
  }
};

module.exports.handler = updateItem;