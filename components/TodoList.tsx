import TodoItem from "./TodoItem";

type Props = {
  todos: string[];
};

export default function TodoList({ todos }: Props) {
  return (
    <ul className="space-y-2">
      {todos.map((todo, index) => (
        <TodoItem key={index} text={todo} />
      ))}
    </ul>
  );
}