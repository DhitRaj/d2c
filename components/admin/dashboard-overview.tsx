import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, ShoppingCart, DollarSign, TrendingUp, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function DashboardOverview() {
  const stats = [
    {
      title: "Total Products",
      value: "2,543",
      change: "+12.5%",
      icon: Package,
      color: "text-blue-600",
    },
    {
      title: "Pending Orders",
      value: "47",
      change: "+4.2%",
      icon: ShoppingCart,
      color: "text-orange-600",
    },
    {
      title: "Total Revenue",
      value: "$54,239",
      change: "+18.3%",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      title: "Active Sellers",
      value: "128",
      change: "+8.1%",
      icon: TrendingUp,
      color: "text-purple-600",
    },
  ]

  const recentOrders = [
    { id: "#ORD-1234", customer: "John Doe", amount: "$234.00", status: "Pending", date: "2 mins ago" },
    { id: "#ORD-1233", customer: "Jane Smith", amount: "$567.00", status: "Completed", date: "15 mins ago" },
    { id: "#ORD-1232", customer: "Bob Wilson", amount: "$123.00", status: "Pending", date: "1 hour ago" },
    { id: "#ORD-1231", customer: "Alice Brown", amount: "$890.00", status: "Completed", date: "2 hours ago" },
  ]

  const supportRequests = [
    { id: "SUP-456", subject: "Product not received", seller: "Tech Store", priority: "High" },
    { id: "SUP-455", subject: "Refund request", seller: "Fashion Hub", priority: "Medium" },
    { id: "SUP-454", subject: "Product quality issue", seller: "Electronics Co", priority: "Low" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-green-600 font-medium">{stat.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Latest orders from your sellers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-medium text-sm">{order.amount}</span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        order.status === "Completed" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Orders
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Support Requests</CardTitle>
            <CardDescription>Active support tickets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {supportRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{request.subject}</p>
                    <p className="text-sm text-muted-foreground">
                      {request.seller} · {request.id}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      request.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : request.priority === "Medium"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {request.priority}
                  </span>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All Requests
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
