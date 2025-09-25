// import passport from "passport";
// import { Strategy as GoogleStrategy } from "passport-google-oauth2";
// import User from "./models/User.model.js";

// passport.use(
//   new GoogleStrategy(
//     {
//       clientID:
//         "48645228969-c3uu030g4vkjks2otdgu1h3c19p90gbg.apps.googleusercontent.com",
//       clientSecret: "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",
//       callbackURL: "http://localhost:5000/auth/google/callback",
//       passReqToCallback: true,
//     },
//     function (request, accessToken, refreshToken, profile, done) {
//       User.findOrCreate({ googleId: profile.id }, function (err, user) {
//         return done(err, user);
//       });
//     }
//   )
// );
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "./models/User.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID:
        "48645228969-c3uu030g4vkjks2otdgu1h3c19p90gbg.apps.googleusercontent.com",
      clientSecret: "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",
      callbackURL: "http://localhost:5000/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ googleId: profile.id });

        if (!user) {
          user = await User.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            avatar: profile.photos[0].value,
          });
        }

        return done(null, user); // req.user = user
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

export default passport;
