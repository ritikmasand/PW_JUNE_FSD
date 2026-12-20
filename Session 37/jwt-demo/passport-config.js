import passport from "passport";

import { Strategy as LocalStrategy } from "passport-local";

const users = [
  {
    id: 1,
    username: "ritik",
    password: "123456",
  },
];
passport.use(
  new LocalStrategy((username, password, done) => {
    const user = users.find((u) => u.username === username);

    if (!user) {
      return done(null, false, {
        message: "Incorrect username",
      });
    }

    if (user.password !== password) {
      return done(null, false, {
        message: "Incorrect password",
      });
    }
    return done(null, user);
  }),
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  const user = users.find((u) => u.id === id);
  done(null, user || false);
});

export default passport;
