import express from "express";
import path from "path";
import helmet from "helmet";
import cors from "cors";
import compress from "compression";
import servicesLoader from './services';
import { expressMiddleware } from "@as-integrations/express5";
import db from "./database";

const utils = {
  db,
};
const services = servicesLoader(utils);

const serviceNames = Object.keys(services);
const root = path.join(__dirname, "../../");


const app = express();

for (let i = 0; i < serviceNames.length; i += 1) {
  const name = serviceNames[i];
  if (name === "graphql") {
    (async () => {
      await services[name].start();
      app.use("/graphql", express.json(), expressMiddleware(services[name]));
      // services[name].applyMiddleware({ app });
    })();
  } else {
    app.use("/${name}", services[name]);
  }
}

if (process.env.NODE_ENV === "production") {
  app.use(helmet());
}
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "*.amazonaws.com"],
    },
  })
);
app.use(helmet.referrerPolicy({ policy: "same-origin" }));
app.use(compress());
app.use(cors());
//app.get('/:path(.*)', (req, res) => res.send("hello world"));
// app.use((req, res) => {r
//   res.send("hello world");
// });
// app.get('/', (req, res, next) => {
//     console.log("First middleware");
//     next();
// }, function(req, res) {
//     console.log("Second middleware");
//     res.send("Hello from the second middleware");
// });

app.use("/", express.static(path.join(root, "dist/client")));
app.use("/uploads", express.static(path.join(root, "public/uploads")));

// app.get('/', (req, res, next) =>{
//     var random = Math.random()*(10-1)+1;
//     if (random>5) next('route');
//     else next()
//     }, function(req, res, next){
//         res.send('first');
//     }
// );
// app.get('/', function(req, res, next){
//     res.send('second');
// }
// );
app.listen(8000, () => console.log("Server listening on port 8000"));
