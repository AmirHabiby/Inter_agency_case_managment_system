import AppAreaChart from "@/components/AppAreaChart";
import AppBarChart from "@/components/AppBarChart";
import AppPieChart from "@/components/AppPieChart";
import CardList from "@/components/CardList";
import TodoList from "@/components/TodoList";
import UserCard from "@/components/UserCard";

const Homepage = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <div className="flex gap-4 justify-between flex-wrap">
          {[
            "Agencies",
            "Scheduled Down Time",
            "System Alerts",
            "Recieved Complients",
          ].map((type, index) => (
            <UserCard key={type} type={type} isOdd={index % 2 === 0} />
          ))}
        </div>
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <CardList title="Latest Registered Agencies" />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <AppPieChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <TodoList />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppAreaChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <CardList title="Announcements" />
      </div>
    </div>
  );
};

export default Homepage;
