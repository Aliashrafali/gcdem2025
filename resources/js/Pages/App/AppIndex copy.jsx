'use client'

import * as React from 'react'
import { Bell, ChevronDown, Globe, Home, LayoutDashboard, LogOut, Menu, MessageSquare, PieChart, School, Settings, Users } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

export default function AppIndex() {
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  return (
    <SidebarProvider>
      <div className="flex h-screen flex-1">
        <Sidebar 
          collapsible={isCollapsed ? 'icon' : 'none'} 
          className="border-r transition-all duration-300"
          style={{
            width: isCollapsed ? '64px' : '240px',
            minWidth: isCollapsed ? '64px' : '240px',
          }}
        >
          <SidebarHeader>
            <div className="flex items-center justify-between py-2">
              {!isCollapsed && <span className="text-xl font-bold text-[#122a4c]">Study Abroad CRM</span>}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsCollapsed(!isCollapsed)}
                className={`${isCollapsed ? 'ml-0' : 'ml-auto'} text-[#122a4c] hover:text-[#0086c0]`}
              >
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle sidebar</span>
              </Button>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <Home className="h-4 w-4" />
                  {!isCollapsed && <span>Dashboard</span>}
                </SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <Users className="h-4 w-4" />
                  {!isCollapsed && <span>Students</span>}
                </SidebarMenuSubButton>
                {!isCollapsed && (
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>All Students</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>Prospective</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>Enrolled</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <School className="h-4 w-4" />
                  {!isCollapsed && <span>Programs</span>}
                </SidebarMenuSubButton>
                {!isCollapsed && (
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>All Programs</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>By Country</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton>By University</SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                )}
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <Globe className="h-4 w-4" />
                  {!isCollapsed && <span>Destinations</span>}
                </SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <MessageSquare className="h-4 w-4" />
                  {!isCollapsed && <span>Messages</span>}
                </SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <PieChart className="h-4 w-4" />
                  {!isCollapsed && <span>Reports</span>}
                </SidebarMenuSubButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuSubButton className="text-[#122a4c] hover:text-[#0086c0]">
                  <Settings className="h-4 w-4" />
                  {!isCollapsed && <span>Settings</span>}
                </SidebarMenuSubButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
            <div className="flex items-center justify-between px-4 py-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 text-[#122a4c] hover:text-[#0086c0]">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    {!isCollapsed && (
                      <>
                        <span>John Doe</span>
                        <ChevronDown className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 overflow-y-auto bg-gray-100 p-8">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-[#122a4c]">Dashboard</h1>
            <Button variant="outline" size="icon" className="text-[#122a4c] hover:text-[#0086c0]">
              <Bell className="h-4 w-4" />
              <span className="sr-only">Notifications</span>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <DashboardCard title="Total Students" value="1,234" icon={<Users className="h-6 w-6" />} />
            <DashboardCard title="Active Programs" value="42" icon={<School className="h-6 w-6" />} />
            <DashboardCard title="Destinations" value="15" icon={<Globe className="h-6 w-6" />} />
            <DashboardCard title="Success Rate" value="92%" icon={<PieChart className="h-6 w-6" />} />
          </div>
          <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
            <h2 className="mb-4 text-xl font-semibold text-[#122a4c]">Recent Activity</h2>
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
        </main>
      </div>
    </SidebarProvider>
  )
}

function DashboardCard({ title, value, icon }) {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#0086c0]">{title}</p>
          <p className="text-2xl font-semibold text-[#122a4c]">{value}</p>
        </div>
        <div className="rounded-full bg-[#ffc824] p-3 text-[#122a4c]">{icon}</div>
      </div>
    </div>
  )
}

function ActivityItem({ title, description, time }) {
  return (
    <div className="flex items-start space-x-4">
      <div className="rounded-full bg-[#ffc824] p-2">
        <LayoutDashboard className="h-4 w-4 text-[#122a4c]" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-[#122a4c]">{title}</p>
        <p className="text-sm text-[#0086c0]">{description}</p>
      </div>
      <p className="text-sm text-gray-400">{time}</p>
    </div>
  )
}