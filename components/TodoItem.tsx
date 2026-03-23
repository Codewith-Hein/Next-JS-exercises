type Props = {
  text: string;
};

export default function TodoItem({ text }: Props) {
  return (
    <li className="flex items-center gap-2 bg-black-50 px-3 py-2 rounded-lg">
      <input type="checkbox" className="peer" />
      <span className="peer-checked:line-through peer-checked:text-gray-400">
        {text}
      </span>
    </li>
  );
}