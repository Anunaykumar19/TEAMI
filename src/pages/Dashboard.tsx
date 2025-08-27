import { MadeWithDyad } from "@/components/made-with-dyad";

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-4xl font-bold mb-4">Welcome to Your Dashboard!</h1>
      <p className="text-xl text-app-foreground">
        This is where your team's progress will be displayed.
      </p>
      <MadeWithDyad />
    </div>
  );
};

export default Dashboard;