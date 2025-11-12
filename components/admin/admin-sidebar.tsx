"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import Image from "next/image"
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  DollarSign,
  Settings,
  BarChart3,
  Tags,
  FileSpreadsheet,
  HelpCircle,
  Layers,
  ChevronDown,
} from "lucide-react"
import { useState } from "react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

const navigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Categories", href: "/admin/categories", icon: Tags },
  {
    name: "Attributes",
    icon: Layers,
    subItems: [
      { name: "Alpha Attributes", href: "/admin/attributes/alpha" },
      { name: "Beta Attributes", href: "/admin/attributes/beta" },
      { name: "Master Keywords", href: "/admin/attributes/keywords" },
      { name: "Brands", href: "/admin/attributes/brands" },
    ],
  },
  { name: "Stock", href: "/admin/stock", icon: Warehouse },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { name: "Payments", href: "/admin/payments", icon: DollarSign },
  { name: "Support", href: "/admin/support", icon: HelpCircle },
  { name: "Reports", href: "/admin/reports", icon: BarChart3 },
  { name: "Bulk Upload", href: "/admin/bulk-upload", icon: FileSpreadsheet },
  { name: "Settings", href: "/admin/settings", icon: Settings },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    navigation.forEach((item) => {
      if (item.subItems) {
        initial[item.name] = item.subItems.some((sub) =>
          pathname.startsWith(sub.href.split("/").slice(0, -1).join("/")),
        )
      }
    })
    return initial
  })

  const toggleMenu = (menuName: string) => {
    setOpenMenus((prev) => ({ ...prev, [menuName]: !prev[menuName] }))
  }

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border text-center">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20250531201919138x52dark_logo255-pHQihbguOdswaButvgBYaywJUx7yxQ.png"
          alt="Direct to Cart"
          width={180}
          height={45}
          className="mb-2 mx-auto"
        />
        <p className="text-sm text-muted-foreground">Admin Panel</p>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          if (item.subItems) {
            const isOpen = openMenus[item.name] || false
            const isAnySubItemActive = item.subItems.some((sub) => pathname === sub.href)

            return (
              <Collapsible key={item.name} open={isOpen} onOpenChange={() => toggleMenu(item.name)}>
                <CollapsibleTrigger
                  className={cn(
                    "flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isAnySubItemActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/10 hover:text-primary",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </div>
                  <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                </CollapsibleTrigger>
                <CollapsibleContent className="pl-8 space-y-1 mt-1">
                  {item.subItems.map((subItem) => {
                    const isActive = pathname === subItem.href
                    return (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className={cn(
                          "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-primary/10 hover:text-primary",
                        )}
                      >
                        {subItem.name}
                      </Link>
                    )
                  })}
                </CollapsibleContent>
              </Collapsible>
            )
          }

          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-primary/10 hover:text-primary",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
