import { Card } from "@heroui/react";

const TaskCard = ({ task }) => {
  const { title, description, priority } = task;
  return (
    <div>
      <Card className="w-full" variant="default">
        <Card.Header>
          <Card.Title>{title}</Card.Title>
          <Card.Description>{description}</Card.Description>
        </Card.Header>
        <Card.Content>
          <p>{priority.toUpperCase()}</p>
        </Card.Content>
      </Card>
    </div>
  );
};

export default TaskCard;
