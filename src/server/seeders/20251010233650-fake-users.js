'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert(
      "Users",
      [
        {
          avatar: "/uploads/avatar1.png",
          username: 'TestUser 2',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          avatar: "/uploads/avatar2.png",
          username: 'TestUser 2',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ],
      {}
    );
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete('Users', null,{});
  }
};
