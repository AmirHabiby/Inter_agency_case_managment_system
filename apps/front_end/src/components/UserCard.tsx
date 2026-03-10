import Image from "next/image";
import Counter from "./Counter";

const UserCard = async ({ type, isOdd }: { type: string; isOdd: boolean }) => {
  return (
    <div className="rounded odd:bg-darkblue even:bg-fadedwhite p-1.5 flex-1 min-w-[250px] min-h-[150px]">
      <div className="flex justify-between items-center">
        <span
          className={`text-[16px] px-2 py-1 rounded-full
         ${isOdd ? "text-whitehover" : "text-darkblue"}`}
        >
          2024/25
        </span>
        <Image
          className="cursor-pointer"
          src="/dotnobg.png"
          alt="dots"
          width={35}
          height={35}
        />
      </div>
      <h1
        className={`text-2xl font-medium my-2 px-2 ${
          isOdd ? "text-whitehover" : "text-darkblue"
        }`}
      >
        <Counter target={30} />
      </h1>
      <h2
        className={`capitalize text-md font-medium px-2 ${
          isOdd ? "text-whitehover" : "text-darkblue"
        }`}
      >
        {type}
      </h2>
    </div>
  );
};

export default UserCard;
