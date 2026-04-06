function QuoteCard() {
  const quoteText = "Жизнь — это то, что происходит с тобой, пока ты строишь другие планы.";
  const author = "Джон Леннон";

  return (
    <blockquote className="quote-card">
      <p>{quoteText}</p>
      <footer>— {author}</footer>
    </blockquote>
  );
}

export default QuoteCard;