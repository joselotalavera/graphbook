import logger from "../../helpers/logger";

const posts = [
  {
    id: 2,
    text: "Lorem ipsum",
    user: {
      avatar: "/uploads/avatar1.png",
      username: "Test User",
    },
  },
  {
    id: 1,
    text: "Lorem ipsum",
    user: {
      avatar: "/uploads/avatar2.png",
      username: "Test User 2",
    },
  },
];
export default function resolver() {
  const { db } = this;
  const { Post, User, Chat, Message } = db.models;
  const Resolvers = {
    RootQuery: {
      posts: (root, args, context) => {
        return Post.findAll({ order: [["createdAt", "DESC"]] });
      },
      chats: (root, args, context) => {
        return User.findAll().then((users)=>{
          if (!users.length){
            return [];
          }
          const userRow = users[0];
          return Chat.findAll({
            include: [{
              model: User,
              required: true,
              through: { where: { userId: userRow.id}},  
            },
            {
              model: Message,
            }],
          });
      });
      },
      chat: (root, { chatId}, context) => {
        return Chat.findByPk(chatId,{
          include: [{
            model: User,
            required: true,
          },
          {
            model: Message,
          }]
        })
      }
    },
    RootMutation: {
      addPost(root, { post, user }, context) {
        // const postObject = {
        //   ...post,
        //   id: posts.length + 1,
        //   user,
        // };
        // posts.push(postObject);
        // logger.log({ level: "info", message: "Post was created" });
        // return postObject;
        return User.findAll().then((users) => {
          const userRow = users[0];
          return Post.create({
            ...post,
          }).then ((newPost) => {
            return Promise.all([
              newPost.setUser(userRow.id)
            ]).then(() => {
              logger.log({ level: "info", message: "Post was created" });
              return newPost;
            })
          });
        });
      },
      addChat(root, {chat}, context){
        return Chat.create().then((newChat)=>{
          return Promise.all([
            newChat.setUsers(chat.users),
          ]).then(() => {
            logger.log({ level: "info", message: "Chat was created" });
            return newChat;
          })
        })
      },
      addMessage(root, {message}, context){
        return User.findAll().then((users)=>{
          const userRow = users[0];
          return Message.create({
            ...message,
          }).then((newMessage)=>{
            return Promise.all([
              newMessage.setUser(userRow.id),
              newMessage.setChat(message.chatId),
            ]).then(() =>{
              logger.log({ level: "info", message: "Message was created" });
              return newMessage;
            })
          })
        })
      }
    },
    Post: {
      user(post, args, context) {
        return post.getUser();
      },
    },
    Message: {
      user(message, args, context){
        return message.getUser();
      },
      chat(message, args, context){
        return message,getChat();
      }
    },
    Chat:{
      messages(chat, args, context){
        return chat.getMessages({order:[['id', 'ASC']]});
      },
      users(chat, args, context){
        return chat.getUsers();
      }
    },
  }
  return Resolvers;
}

// export default Resolvers;
