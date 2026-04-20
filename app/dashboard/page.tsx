"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Home,
  BookOpen,
  Building2,
  Users2,
  BarChart3,
  LogOut,
  Menu,
  Search,
  MoreHorizontal,
  Calendar,
  MapPin,
  DollarSign,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/lib/auth";

const recentBookings = [
  {
    id: "001",
    property: "Riad Andallaspa",
    location: "Marrakech",
    guest: "Mohamed Ali",
    date: "2024-04-15",
    nights: 3,
    price: "$891",
    status: "Confirmed",
  },
  {
    id: "002",
    property: "Dar Anika",
    location: "Fez",
    guest: "Sarah Johnson",
    date: "2024-04-20",
    nights: 5,
    price: "$1,245",
    status: "Confirmed",
  },
  {
    id: "003",
    property: "Ryad Karmela",
    location: "Essaouira",
    guest: "Jean Dupont",
    date: "2024-04-25",
    nights: 2,
    price: "$594",
    status: "Pending",
  },
];

const stats = [
  {
    label: "Total Bookings",
    arLabel: "إجمالي الحجوزات",
    value: "1,243",
    icon: BookOpen,
    trend: "+12%",
  },
  {
    label: "Revenue",
    arLabel: "الإيرادات",
    value: "$45,231",
    icon: DollarSign,
    trend: "+8%",
  },
  {
    label: "Occupancy Rate",
    arLabel: "نسبة الإشغال",
    value: "87%",
    icon: TrendingUp,
    trend: "+4%",
  },
  {
    label: "Active Properties",
    arLabel: "العقارات النشطة",
    value: "12",
    icon: Building2,
    trend: "100%",
  },
];

const navItems = [
  { label: "Dashboard", arLabel: "لوحة التحكم", icon: Home, href: "#" },
  { label: "Bookings", arLabel: "الحجوزات", icon: BookOpen, href: "#" },
  { label: "Properties", arLabel: "العقارات", icon: Building2, href: "#" },
  { label: "Guests", arLabel: "الضيوف", icon: Users2, href: "#" },
  { label: "Analytics", arLabel: "التحليلات", icon: BarChart3, href: "#" },
];

export default function DashboardPage() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white sm:flex sm:flex-col">
        <div className="flex h-16 items-center border-b border-slate-200 px-6">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF5A2A]">
              <Logo className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-slate-900">MoroTrips</span>
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">
                  {item.label}
                  <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">{item.arLabel}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <Button
            onClick={logout}
            variant="ghost"
            className="w-full justify-start gap-2 text-slate-700 hover:bg-red-50 hover:text-red-700"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-sm font-medium">Logout / تسجيل الخروج</span>
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white sm:hidden">
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF5A2A]">
              <Logo className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-slate-900">MoroTrips</span>
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-60">
              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-700 transition hover:bg-slate-100"
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">
                        {item.label}
                        <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">{item.arLabel}</span>
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 sm:ml-64">
        <div className="space-y-6 p-4 sm:p-8">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
              <p dir="rtl" lang="ar" className="mt-1 font-arabic-heading text-xl font-semibold text-slate-700">
                لوحة التحكم
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Welcome back, {user?.firstName}! Here's your performance overview.
              </p>
              <p dir="rtl" lang="ar" className="mt-1 font-arabic-heading text-sm text-slate-600">
                أهلاً بعودتك {user?.firstName}، هذه نظرة عامة على أدائك.
              </p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="h-10 w-10">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-600 text-white">
                    {user?.firstName?.charAt(0).toUpperCase()}
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {user?.firstName} {user?.lastName}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile Settings / إعدادات الحساب</DropdownMenuItem>
                <DropdownMenuItem>Preferences / التفضيلات</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  Logout / تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} className="border-slate-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-slate-600">
                        {stat.label}
                        <span className="ml-1 font-arabic-heading" dir="rtl" lang="ar">{stat.arLabel}</span>
                      </CardTitle>
                      <div className="rounded-lg bg-blue-100 p-2">
                        <Icon className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-1">
                    <div className="text-2xl font-bold text-slate-900">
                      {stat.value}
                    </div>
                    <p className="text-xs text-green-600 font-medium">
                      {stat.trend} from last month / مقارنة بالشهر الماضي
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <Input
              type="search"
              placeholder="Search bookings, properties, or guests... / ابحث عن الحجز أو العقار أو الضيف..."
              className="pl-10 border-slate-200"
            />
          </div>

          {/* Recent Bookings */}
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle>Recent Bookings / أحدث الحجوزات</CardTitle>
              <CardDescription>
                Your latest bookings from this month / آخر حجوزاتك لهذا الشهر
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-200">
                      <TableHead>Property / العقار</TableHead>
                      <TableHead>Guest / الضيف</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Check-in / الوصول
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        Nights / الليالي
                      </TableHead>
                      <TableHead className="hidden lg:table-cell">
                        Total / الإجمالي
                      </TableHead>
                      <TableHead>Status / الحالة</TableHead>
                      <TableHead className="w-8" />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id} className="border-slate-200">
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium text-slate-900">
                              {booking.property}
                            </p>
                            <p className="flex items-center gap-1 text-xs text-slate-600">
                              <MapPin className="h-3 w-3" />
                              {booking.location}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-slate-900">
                          {booking.guest}
                        </TableCell>
                        <TableCell className="hidden text-sm text-slate-600 sm:table-cell">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            {booking.date}
                          </div>
                        </TableCell>
                        <TableCell className="hidden text-sm text-slate-900 md:table-cell">
                          {booking.nights} night
                          {booking.nights > 1 ? "s" : ""}
                        </TableCell>
                        <TableCell className="hidden font-medium text-slate-900 lg:table-cell">
                          {booking.price}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              booking.status === "Confirmed"
                                ? "success"
                                : "warning"
                            }
                          >
                            {booking.status === "Confirmed" ? "Confirmed / مؤكد" : "Pending / قيد الانتظار"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions / الإجراءات</DropdownMenuLabel>
                              <DropdownMenuItem>View Details / عرض التفاصيل</DropdownMenuItem>
                              <DropdownMenuItem>Edit / تعديل</DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                Cancel / إلغاء
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
            <CardFooter className="border-t border-slate-200">
              <p className="text-sm text-slate-600">
                Showing 1-3 of {recentBookings.length} recent bookings / عرض 1-3 من أصل {recentBookings.length}
              </p>
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  );
}
