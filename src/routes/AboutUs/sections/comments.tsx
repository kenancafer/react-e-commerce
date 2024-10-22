import Card from "../../../components/AboutUsCommentCard/Card";
import comments from "./text";
const Comments = () => {
  return (
    <div className="container mx-auto max-w-screen-xl">
      <hr />
      yıldızlar
      <hr />
      <div>buraya buton</div>
      <div>
        {comments.map((comment, index) => (
          <Card
            key={index}
            rate={comment.rate}
            name={comment.name}
            productName={comment.productName}
            comment={comment.comment}
            commentTitle={comment.commentTitle}
          />
        ))}
      </div>
    </div>
  );
};

export default Comments;
