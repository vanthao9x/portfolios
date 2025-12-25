import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { cardData, CardDataType } from "../constants";
import FloatingPhone from "./FloatingPhone";

type CardProps = CardDataType & {
  setCards: React.Dispatch<React.SetStateAction<CardDataType[]>>;
  cards: CardDataType[];
};

const ShuffleCards = () => {
  const [cards, setCards] = useState<CardDataType[]>(cardData);
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div
      className="grid h-[400px] w-full place-items-center -mt-12 ml-8 relative"
      onMouseEnter={() => cards.length > 0 && setShowMessage(true)}
      onMouseLeave={() => setShowMessage(false)}
    >
      {showMessage && cards.length > 0 && (
        <div className="absolute top-0 left-auto bg-black text-white px-4 py-2 rounded-md z-20">
          Drag all images away
        </div>
      )}
      {cards.length > 0 ? (
        cards.map((card) => (
          <Card key={card.id} cards={cards} setCards={setCards} {...card} />
        ))
      ) : (
        <div className="pt-12 pl-24">
          <FloatingPhone />
        </div>
      )}
    </div>
  );
};

const Card: React.FC<CardProps> = ({ id, url, setCards, cards }) => {
  const x = useMotionValue(0);
  const rotateRaw = useTransform(x, [-150, 150], [-18, 18]);
  const opacity = useTransform(x, [-150, 0, 150], [0, 1, 0]);

  const isFront = id === cards[cards.length - 1].id;

  const rotate = useTransform(() => {
    const offset = isFront ? 0 : id % 2 ? 6 : -6;
    return `${rotateRaw.get() + offset}deg`;
  });

  const handleDragEnd = () => {
    if (Math.abs(x.get()) > 100) {
      setCards((prev) => prev.filter((card) => card.id !== id));
    } else {
      x.set(0);
    }
  };

  return (
    <motion.img
      src={url}
      alt="Placeholder alt"
      className="h-150 w-100 origin-bottom rounded-lg bg-white object-cover hover:cursor-grab active:cursor-grabbing"
      style={{
        gridRow: 1,
        gridColumn: 1,
        x,
        opacity,
        rotate,
        zIndex: isFront ? 10 : 0,
        transition: "0.125s transform",
        boxShadow: isFront
          ? "0 20px 25px -5px rgb(0 0 0 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.5)"
          : undefined,
      }}
      animate={{ scale: isFront ? 1 : 0.98 }}
      drag={isFront ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
    />
  );
};

export default ShuffleCards;
