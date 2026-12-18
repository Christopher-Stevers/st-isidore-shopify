const BuyBoxDescription = ({description}: {description: string}) => {
  return (
    <div
      className="product-description w-full min-w-0 font-sans text-base leading-relaxed"
      dangerouslySetInnerHTML={{__html: description}}
    />
  );
};

export default BuyBoxDescription;
