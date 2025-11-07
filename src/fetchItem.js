'use strict';

const { v4 } = require('uuid');
const AWS = require('aws-sdk');

const dynamoDB = new AWS.DynamoDB.DocumentClient();

const insertItem = async (event) => {
  try {
    const body = JSON.parse(event.body || '{}');

    if (!body.item) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Campo "item" é obrigatório' }),
      };
    }

    const newItem = {
      id: v4(),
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
    console.error('Erro ao inserir item:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Erro ao inserir item',
        error: error.message,
      }),
    };
  }
};

module.exports = { handler: insertItem };
