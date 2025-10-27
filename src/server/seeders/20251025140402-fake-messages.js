'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const chatsAndUsers = Promise.all([
      queryInterface.sequelize.query('SELECT id FROM Chats;'),
      queryInterface.sequelize.query('SELECT id FROM Users;'),
    ]);
    return chatsAndUsers.then((rows) =>{
      const chats = rows[0][0];
      const users = rows[1][0];
      return queryInterface.bulkInsert('Messages', [{
        userId: users[0].id,
        chatId: chats[0].id,
        text: 'Hello there!',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userId: users[1].id,
        chatId: chats[0].id,
        text: 'General Kenobi!',
        createdAt: new Date(),
        updatedAt: new Date(),
      }],
      {}
      )
    })
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Messages', null,{});
  }
};
