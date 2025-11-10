import { Head, Link } from "@inertiajs/react";
import {
    Bell,
    Globe,
    LayoutDashboard,
    PieChart,
    School,
    Sidebar,
    Users,
} from "lucide-react";
import AppLayout from "./AppLayout";
import { Button } from "../../Components/ui/button";
import RecentApplications from "@/Components/RecentApplications";
import {ApplicantChart} from "./ApplicantChart";
import {MonthChart} from "./MonthChart";
import {UserChart} from "./UserChart";

export default function AppIndex({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="App" />
            <AppLayout>
                <div className="container mx-auto px-4">
                    <div className="mb-8 flex items-center ">
                        <h4 className=" font-bold text-primary flex-1">
                            Dashboard
                        </h4>
                        <Button
                            variant="link"
                            size="icon"
                            className="text-primary hover:text-blue mx-3"
                        >
                            <Bell className="h-4 w-4" />
                            <span className="sr-only">Notifications</span>
                        </Button>
                        <Link
                            href={route("app.index")}
                            className="text-white px-3 button-primary"
                        >
                            New Customer
                        </Link>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <DashboardCard
                            title="Total Students"
                            value="1,234"
                            icon={<Users className="h-6 w-6" />}
                        />
                        <DashboardCard
                            title="Active Programs"
                            value="42"
                            icon={<School className="h-6 w-6" />}
                        />
                        <DashboardCard
                            title="Destinations"
                            value="15"
                            icon={<Globe className="h-6 w-6" />}
                        />
                        <DashboardCard
                            title="Success Rate"
                            value="92%"
                            icon={<PieChart className="h-6 w-6" />}
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-8">
                        <div className="mt-8 rounded-lg bg-white p-6 shadow-md col-span-2">
                            <h2 className="mb-4 text-xl font-semibold text-primary">
                                Recent Activity
                            </h2>
                            <div className="space-y-4">
                                <ActivityItem
                                    title="New student application"
                                    description="Sarah Johnson applied for the Fall 2024 semester in Paris."
                                    time="2 hours ago"
                                />
                                <ActivityItem
                                    title="Program update"
                                    description="The 'Study in Japan' program has been updated with new course offerings."
                                    time="Yesterday"
                                />
                                <ActivityItem
                                    title="Destination added"
                                    description="New study abroad destination: Barcelona, Spain has been added."
                                    time="2 days ago"
                                />
                            </div>
                        </div>
                        <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
                            <h2 className="mb-4 text-xl font-semibold text-primary">
                                Today's Task
                            </h2>
                            <RecentApplications />
                        </div>
                    </div>
                    <div className="grid grid-cols-3 mt-8 gap-8">
                        <UserChart />
                        <MonthChart />
                        <ApplicantChart />
                    </div>
                </div>
            </AppLayout>
        </>
    );

    function DashboardCard({ title, value, icon }) {
        return (
            <div className="rounded-lg bg-white p-6 shadow-md">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-blue">{title}</p>
                        <p className="text-2xl font-semibold text-primary">
                            {value}
                        </p>
                    </div>
                    <div className="rounded-full bg-yellow p-3 text-primary">
                        {icon}
                    </div>
                </div>
            </div>
        );
    }

    function ActivityItem({ title, description, time }) {
        return (
            <div className="flex items-start space-x-4 border-b pb-5">
                <div className="rounded-full bg-yellow p-2">
                    <LayoutDashboard className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1">
                    <div className="flex justify-between gap-3">
                        <p className="font-medium  text-blue mb-0">{title}</p>
                        <p className="text-sm text-gray-400 mb-0">{time}</p>
                    </div>
                    <p className="text-sm text-primary  mb-0">{description}</p>
                </div>
            </div>
        );
    }
}
