import express from "express";
const router = express.Router();

import comments from "../data/comments.js";

router.route("/").get((req, res) => {
  let result = comments;

  if (req.query.userId) {
    result = comments.filter((c) => c.userId == req.query.userId);
  }

  if (req.query.postId) {result = comments.filter((c) => c.postId == req.query.postId);
  }

  res.json(result);
})

  .post((req, res) => {
    const comment = {
      id: comments.length + 1,
      userId: req.body.userId,
      postId: req.body.postId,
      body: req.body.body
    };

    comments.push(comment);

    res.json(comment);
  });

// GET /comments/:id
router.get("/:id", (req, res) => {const comment = comments.find((c) => c.id == req.params.id);

  res.json(comment);
});

// PATCH /comments/:id
router.patch("/:id", (req, res) => {const comment = comments.find((c) => c.id == req.params.id);

  comment.body = req.body.body;

  res.json(comment);
});

// DELETE /comments/:id
router.delete("/:id", (req, res) => {const index = comments.findIndex((c) => c.id == req.params.id);

  const deleted = comments.splice(index, 1);

  res.json(deleted);
});

export default router;

