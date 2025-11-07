'use strict';

const AWS = require('aws-sdk');
const dynamoDB = new AWS.DynamoDB.DocumentClient();

const fetchItems = async (event) => {
  try {
    const results = await dynamoDB.scan({ TableName: 'ItemTableNew' }).promise();
    const items = results.Items || [];
    return {
      statusCode: 200,
      body: JSON.stringify(items),
    };
  } catch (error) {
    console.error('Error fetching items:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Error fetching items' }),
    };
  }
};

module.exports.handler = fetchItems;
