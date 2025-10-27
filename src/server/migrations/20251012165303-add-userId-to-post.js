'use strict';

const { query } = require('express');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    return Promise.all([
      queryInterface.addColumn('Posts', 'userId',{
        type: Sequelize.INTEGER,
      }),
      queryInterface.addConstraint('Posts',{
        fields: ['userId'],
        type:'foreign key',
        name: 'fk_post_user',
        references:{
          table: 'Users',
          fields: ['id'],
        },
        onDelete: 'cascade',
        onUpdate: 'cascade',
      })
    ])
  },

  async down (queryInterface, Sequelize) {
   return Promise.all([
    queryInterface.removeColumn('Posts', 'userId'),
   ])
  }
};
