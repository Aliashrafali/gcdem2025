import { Link, usePage } from "@inertiajs/react";
import {
    ChartBar,
    Contact,
    EllipsisVertical,
    Globe,
    Home,
    Layers,
    Newspaper,
    UserCheck
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

import { Avatar, AvatarFallback } from "@/Components/ui/avatar";

export default function AppSidebar() {
    const user = usePage().props.auth.user;
    // console.log(user);
    const menuItems = [
        {
            text: "Dashboard",
            activeHas: "app",
            url: "app.index",
            Icon: Home,
            access: "all",
        },
        // {
        //     text: "Website",
        //     activeHas: "website",
        //     url: "webiste.index",
        //     Icon: Globe,
        //     access: "admin|content-writer",
        // },
        {
            text: "Page",
            activeHas: "page",
            url: "page.index",
            Icon: Layers,
            access: "admin|content-writer",
        },
        {
            text: "Blog",
            activeHas: "blog",
            url: "blog.index",
            Icon: Newspaper,
            access: "admin|content-writer",
        },
        {
            text: "Testimony",
            activeHas: "testimony",
            url: "testimony.index",
            Icon: UserCheck,
            access: "admin",
        },
        {
            text: "Gallery",
            activeHas: "gallery",
            url: "gallery.index",
            Icon: ChartBar,
            access: "admin",
        },
        {
            text: "Subscriber",
            activeHas: "subscriber",
            url: "subscriber.index",
            Icon: UserCheck,
            access: "admin",
        },
        {
            text: "Contact",
            activeHas: "contact",
            url: "contact.index",
            Icon: Contact,
            access: "admin",
        },
        {
            text: "Tracker",
            activeHas: "tracker",
            url: "tracker.index",
            Icon: ChartBar,
            access: "admin",
        },
        { type: "divider" },

        {
            text: "Website",
            activeHas: "website",
            url: "webiste.index",
            Icon: Globe,
            access: "admin|content-writer",
        },

        // {
        //     text: "Leads",
        //     activeHas: "lead",
        //     url: "lead.index",
        //     Icon: Filter,
        //     access: "admin|user",
        // },
        // {
        //     text: "Task",
        //     activeHas: "task",
        //     url: "dashboard",
        //     Icon: ListTodo,
        //     access: "admin|user",
        // },
        // {
        //     text: "Students",
        //     activeHas: "student",
        //     url: "student.index",
        //     Icon: Users,
        //     access: "admin|user",
        // },
        // {
        //     text: "Visa",
        //     activeHas: "visa",
        //     url: "dashboard",
        //     Icon: TicketsPlane,
        //     access: "admin|user",
        // },
        // {
        //     text: "University",
        //     activeHas: "university",
        //     url: "university.index",
        //     Icon: Earth,
        //     access: "admin|user",
        // },
        // {
        //     text: "Courses",
        //     activeHas: "course",
        //     url: "course.index",
        //     Icon: GraduationCap,
        //     access: "admin|user",
        // },
        // {
        //     text: "Reminder",
        //     activeHas: "reminder",
        //     url: "dashboard",
        //     Icon: Bell,
        //     access: "admin|user",
        // },

        // { type: "divider" },

        // {
        //     text: "User",
        //     activeHas: "user",
        //     url: "user.index",
        //     Icon: User,
        //     access: "admin",
        // },
        // // { text: "Reports", activeHas:"report", url: "dashboard", Icon: ChartBarBig, access: "admin" },
        // {
        //     text: "Settings",
        //     activeHas: "setting",
        //     url: "settings.index",
        //     Icon: Settings,
        //     access: "admin",
        // },
    ];

    let dropdownItems = [
        {
            text: "User",
            // activeHas: "user",
            url: "user.index",
            // Icon: User,
            access: "admin",
        },
        // { text: "Reports", activeHas:"report", url: "dashboard", Icon: ChartBarBig, access: "admin" },
        {
            text: "Settings",
            // activeHas: "setting",
            url: "settings.index",
            // Icon: Settings,
            access: "admin",
        },
        {
            text: "Logout",
            // activeHas: "setting",
            url: "logout",
            method: "post",
            // Icon: Settings,
            access: "admin",
        },
    ];

    const checkRole = () => {
        // roles are not coming in the auth from usePage need to check for now we are returning true
        // return user.roles && user.roles.some(role => roles.split('|').includes(role.name));
        return true;
    };

    return (
        <aside
            id="sidebar"
            className="w-64 bg-white shadow 
            flex flex-col min-h-screen
            border-r border-slate-200 transition-all duration-300 fixed h-full bg-white z-10"
        >
            <div className="flex items-center justify-between p-4 bg-primary text-white">
                <span className="text-xl font-bold capitalize text-center">
                  CIMOTECH SITE
                </span>
                <button
                    id="toggleSidebar"
                    className="text-primary hover:text-blue"
                >
                    <span className="sr-only">Toggle sidebar</span>
                </button>
            </div>
            <nav className="sleek-scrollbar  overflow-auto flex-1">
                {menuItems.map((item, index) =>
                    item.type === "divider" ? (
                        <div key={index} className="border-b my-3"></div>
                    ) : (
                        checkRole() && (
                            <div key={item.text}>
                                <MenuLink
                                    activeHas={item.activeHas}
                                    text={item.text}
                                    url={item.url}
                                    Icon={item.Icon}
                                />
                            </div>
                        )
                    )
                )}
            </nav>
            <div className=" w-full rounded bg-gray-50 flex justify-between gap-3">
                <div className="flex w-full text-left px-4 py-3 text-primary hover:bg-slate-100 hover:text-blue">
                    {/* <img
                        src="https://via.placeholder.com/40"
                        alt="User Avatar"
                        className="w-10 h-10 rounded-full mr-2"
                    /> */}
                    <Avatar>
                    <AvatarFallback className="uppercase bg-primary text-white">
                        {user.name.substring(0, 2)}
                        </AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="menu-text mb-0">{user.name}</p>
                        <p className="text-xs text-gray-500 mb-0">
                            {user.email}
                        </p>
                    </div>
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <div className="px-5">
                            <EllipsisVertical className="h-5 w-5 text-gray-600" />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {dropdownItems.map((item, index) =>
                            item.type === "divider" ? (
                                <div
                                    key={index}
                                    className="border-b my-3"
                                ></div>
                            ) : (
                                checkRole() && (
                                    <DropdownMenuItem key={item.text}>
                                            <Link
                                                method={item.method ? item.method : "get"}
                                                as="button"
                                            href={route(item.url)}
                                            className="w-full text-left"
                                                // activeHas={item.activeHas}
                                                // text={item.text}
                                                // url={item.url}
                                                // Icon={item.Icon}
                                            >{item.text}</Link>
                                        
                                    </DropdownMenuItem>
                                )
                            )
                        )}
                        {/* <DropdownMenuItem>Profile</DropdownMenuItem>
                        <DropdownMenuItem>Billing</DropdownMenuItem>
                        <DropdownMenuItem>Team</DropdownMenuItem>
                        <DropdownMenuItem>Subscription</DropdownMenuItem> */}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </aside>
    );

    function MenuLink({ text, url, Icon, activeHas }) {
        const isActive = location.pathname.startsWith(`/admin/${activeHas}`);

        return (
            <Link
                href={route(url)}
                className={
                    "group flex items-center px-4 py-3 hover:bg-slate-100 hover:text-blue text-sm " +
                    (isActive ? " bg-slate-100 text-blue" : "text-primary")
                }
            >
                <Icon
                    className={
                        "h-5 text-xs w-5 mr-2 group-hover:stroke-blue " +
                        (isActive ? " stroke-blue" : " stroke-primary ")
                    }
                />
                <span className="menu-text">{text} </span>
            </Link>
        );
    }
}
