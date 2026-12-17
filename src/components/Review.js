
import React, { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "susan smith",
    job: "web developer",
    image: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-1_rfzshl.jpg",
    text: "I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up."
  },
  {
    id: 2,
    name: "anna johnson",
    job: "web designer",
    image: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883409/person-2_np9x5l.jpg",
    text: "Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub."
  },
  {
    id: 3,
    name: "peter jones",
    job: "intern",
    image: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883417/person-3_ipa0mj.jpg",
    text: "Sriracha literally flexitarian irony, vape marfa unicorn."
  },
  {
    id: 4,
    name: "bill anderson",
    job: "the boss",
    image: "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883423/person-4_t9nxjt.jpg",
    text: "Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe."
  }
];

const Review = () => {
  const [index, setIndex] = useState(0);

  const { id, name, job, image, text } = reviews[index];

  // Previous review
  const prevReview = () => {
    setIndex((currentIndex) => {
      return currentIndex === 0
        ? reviews.length - 1
        : currentIndex - 1;
    });
  };

  // Next review
  const nextReview = () => {
    setIndex((currentIndex) => {
      return currentIndex === reviews.length - 1
        ? 0
        : currentIndex + 1;
    });
  };

  // Random review (excluding current review)
  const randomReview = () => {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * reviews.length);
    } while (randomIndex === index);

    setIndex(randomIndex);
  };

  return (
    <article className="review">
      <img
        src={image}
        alt={name}
        className="person-img"
      />

      <h4 id={`author-${id}`} className="author">
        {name}
      </h4>

      <p className="job">{job}</p>

      <p className="info">{text}</p>

      <div className="button-container">
        <button className="prev-btn" onClick={prevReview}>
          Previous
        </button>

        <button className="next-btn" onClick={nextReview}>
          Next
        </button>
      </div>

      <button className="random-btn" onClick={randomReview}>
        surprise me
      </button>
    </article>
  );
};

export default Review;
