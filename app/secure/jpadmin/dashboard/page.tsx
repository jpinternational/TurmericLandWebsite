"use client"
import React, { useState, useEffect } from 'react'
import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  ShoppingBag,
  Award,
  MessageSquare,
  Image as ImageIcon,
  Megaphone,
  LogOut,
  User
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ChartAreaInteractive } from '@/components/ui/visitor-chart'
import { DataTableDemo } from './admin-products'
import { CertificationsTable } from './admin-certifications'
import { TestimonialsTable } from './admin-testimonials'
import { GalleryTable } from './admin-gallery'
import { AnnouncementsTable } from './admin-announcements'
import Link from 'next/link'
import { motion } from "framer-motion"
import { useRouter } from 'next/navigation'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [open, setOpen] = useState(false)
  const router = useRouter()

  // Auth guard — redirect to login if not authenticated
  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem('jp_admin_auth')) {
      router.replace('/secure/jpadmin')
    }
  }, [])

  const handleLogout = () => {
    sessionStorage.removeItem('jp_admin_auth')
    router.push('/secure/jpadmin')
  }

  const links = [
    {
      label: "Dashboard",
      href: "#",
      icon: <LayoutDashboard className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "dashboard"
    },
    {
      label: "Products",
      href: "#",
      icon: <ShoppingBag className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "products"
    },
    {
      label: "Certifications",
      href: "#",
      icon: <Award className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "certifications"
    },
    {
      label: "Testimonials",
      href: "#",
      icon: <MessageSquare className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "testimonials"
    },
    {
      label: "Spice Gallery",
      href: "#",
      icon: <ImageIcon className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "gallery"
    },
    {
      label: "Announcement",
      href: "#",
      icon: <Megaphone className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "announcements"
    },
    {
      label: "Logout",
      href: "/secure/jpadmin",
      icon: <LogOut className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />,
      id: "logout"
    }
  ]

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-neutral-800">Dashboard Overview</h1>
            <div className="rounded-xl border p-0 bg-white overflow-hidden">
              <ChartAreaInteractive />
            </div>
          </div>
        )
      case "products":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-neutral-800">Product Management</h1>
            <DataTableDemo />
          </div>
        )
      case "certifications":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-neutral-800">Certifications</h1>
            <CertificationsTable />
          </div>
        )
      case "testimonials":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-neutral-800">Testimonials</h1>
            <TestimonialsTable />
          </div>
        )
      case "gallery":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-neutral-800">Spice Gallery</h1>
            <GalleryTable />
          </div>
        )
      case "announcements":
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-neutral-800">Announcements</h1>
            <AnnouncementsTable />
          </div>
        )
      default:
        return <div>Select a menu item</div>
    }
  }

  return (
    <div className={cn(
      "flex flex-col md:flex-row bg-neutral-50 dark:bg-neutral-900 w-full flex-1 mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
      "h-screen"
    )}>
      <Sidebar open={open} setOpen={setOpen}>
        <SidebarBody className="justify-between gap-10">
          <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
            {open ? <Logo /> : <LogoIcon />}
            <div className="mt-8 flex flex-col gap-2">
              {links.map((link, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    if (link.id === "logout") {
                      handleLogout()
                    } else {
                      setActiveTab(link.id)
                    }
                  }}
                  className="cursor-pointer"
                >
                  <SidebarLink
                    link={{ ...link, href: "#" }}
                    className={cn(
                      activeTab === link.id && link.id !== "logout" ? "bg-neutral-200 dark:bg-neutral-700 rounded-md" : ""
                    )}
                  />
                </div>
              ))}
            </div>
          </div>
          <div>
            <SidebarLink
              link={{
                label: "JP Admin",
                href: "#",
                icon: (
                  <div className="h-7 w-7 flex-shrink-0 rounded-full bg-neutral-200 flex items-center justify-center">
                    <User className="h-4 w-4 text-neutral-700" />
                  </div>
                ),
              }}
            />
          </div>
        </SidebarBody>
      </Sidebar>
      <div className="flex flex-1 flex-col overflow-y-auto">
        <div className="p-4 md:p-10 flex flex-col gap-2 w-full h-full">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}

export const Logo = () => {
  return (
    <Link
      href="#"
      className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="h-6 w-8 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-bl-sm rounded-tl-lg flex-shrink-0" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-bold text-black dark:text-white whitespace-pre"
      >
        Turmericland
      </motion.span>
    </Link>
  );
};

export const LogoIcon = () => {
  return (
    <Link
      href="#"
      className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
    >
      <div className="h-6 w-8 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-bl-sm rounded-tl-lg flex-shrink-0" />
    </Link>
  );
};

export default Dashboard