"use strict";

const user = require('../models/user');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
     */
    return queryInterface.sequelize
      .query("SELECT id FROM Users;")
      .then((users) => {
        const userRows = users[0]
        queryInterface.bulkInsert(
          "Posts",
          [
            {
              text: "Lorem ipsum 1",
              createdAt: new Date(),
              updatedAt: new Date(),
              userId: userRows[0].id
            },
            {
              text: "Lorem ipsum 2",
              createdAt: new Date(),
              updatedAt: new Date(),
              userId: userRows[1].id
            },
          ],
          {}
        );
      });
  },

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    return queryInterface.bulkDelete("Posts", null, {});
  },
};
