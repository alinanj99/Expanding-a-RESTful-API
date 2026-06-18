import express from "express";
const router = express.Router();

import posts from "../data/posts.js";
import comments from "../data/comments.js";
import error from "../utilities/error.js";

router
  .route("/")
  .get((req, res) => {
    let result = posts;

    if (req.query.userId) {
      result = posts.filter(
        (post) => post.userId == req.query.userId
      );
    }

    const links = [
      {
        href: "posts/:id",
        rel: ":id",
        type: "GET",
      },
    ];

    res.json({ posts: result, links });
  })
  .post((req, res, next) => {
    if (req.body.userId && req.body.title && req.body.content) {
      const post = {
        id: posts[posts.length - 1].id + 1,
        userId: req.body.userId,
        title: req.body.title,
        content: req.body.content,
      };

      posts.push(post);
      res.json(posts[posts.length - 1]);
    } else next(error(400, "Insufficient Data"));
  });

router
  .route("/:id")
  .get((req, res, next) => {
    const post = posts.find((p) => p.id == req.params.id);

    const links = [
      {
        href: `/${req.params.id}`,
        rel: "",
        type: "PATCH",
      },
      {
        href: `/${req.params.id}`,
        rel: "",
        type: "DELETE",
      },
    ];

    if (post) res.json({ post, links });
    else next();
  })
  .patch((req, res, next) => {
    const post = posts.find((p, i) => {
      if (p.id == req.params.id) {
        for (const key in req.body) {
          posts[i][key] = req.body[key];
        }
        return true;
      }
    });

    if (post) res.json(post);
    else next();
  })
  .delete((req, res, next) => {
    const post = posts.find((p, i) => {
      if (p.id == req.params.id) {
        posts.splice(i, 1);
        return true;
      }
    });

    if (post) res.json(post);
    else next();
  });

  // GET /posts/:id/comments
router.get("/:id/comments", (req, res) => {
  const result = comments.filter(
    (c) => c.postId == req.params.id
  );

  res.json(result);
});

// GET /posts/:id/comments?userId=1
router.get("/:id/comments", (req, res) => {
  let result = comments.filter(
    (c) => c.postId == req.params.id
  );

  if (req.query.userId) {
    result = result.filter(
      (c) => c.userId == req.query.userId
    );
  }

  res.json(result);
});

export default router;