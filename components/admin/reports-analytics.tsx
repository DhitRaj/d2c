"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, TrendingUp, Package, ShoppingCart, DollarSign } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function ReportsAnalytics() {
  const topProducts = [
    { rank: 1, name: "Wireless Headphones", sales: 456, revenue: "$45,600" },
    { rank: 2, name: "Smart Watch Pro", sales: 342, revenue: "$102,600" },
    { rank: 3, name: "Gaming Mouse", sales: 298, revenue: "$17,880" },
    { rank: 4, name: "USB-C Cable", sales: 267, revenue: "$5,340" },
    { rank: 5, name: "Phone Case", sales: 234, revenue: "$5,850" },
  ]

  const topSellers = [
    { rank: 1, name: "Tech Store", orders: 234, revenue: "$56,780", commission: "$5,678" },
    { rank: 2, name: "Fashion Hub", orders: 198, revenue: "$45,230", commission: "$4,523" },
    { rank: 3, name: "Electronics Co", orders: 167, revenue: "$38,900", commission: "$3,890" },
    { rank: 4, name: "Home & Garden", orders: 145, revenue: "$32,450", commission: "$3,245" },
    { rank: 5, name: "Sports World", orders: 123, revenue: "$28,670", commission: "$2,867" },
  ]

  const performanceMetrics = [
    { metric: "Order Fulfillment Rate", value: "96.5%", trend: "+2.3%" },
    { metric: "Average Order Value", value: "$124.50", trend: "+8.1%" },
    { metric: "Customer Satisfaction", value: "4.8/5.0", trend: "+0.2" },
    { metric: "Return Rate", value: "2.3%", trend: "-0.5%" },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1">Performance insights and sales reports</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
            <DollarSign className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$202,060</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-medium">+18.3%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
            <ShoppingCart className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,597</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-blue-600 font-medium">+12.5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Products Sold</CardTitle>
            <Package className="h-5 w-5 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,597</div>
            <p className="text-xs text-muted-foreground mt-1">Across 234 unique products</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Commission Earned</CardTitle>
            <TrendingUp className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$20,203</div>
            <p className="text-xs text-muted-foreground mt-1">10% average commission rate</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sales">
        <TabsList>
          <TabsTrigger value="sales">Sales Report</TabsTrigger>
          <TabsTrigger value="products">Top Products</TabsTrigger>
          <TabsTrigger value="sellers">Top Sellers</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Sales Overview</CardTitle>
              <CardDescription>Sales performance for the current month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80 flex items-center justify-center border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">Sales chart visualization would go here</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Selling Products</CardTitle>
              <CardDescription>Best performing products this month</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Rank</TableHead>
                    <TableHead>Product Name</TableHead>
                    <TableHead>Units Sold</TableHead>
                    <TableHead>Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topProducts.map((product) => (
                    <TableRow key={product.rank}>
                      <TableCell>
                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                          {product.rank}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{product.name}</TableCell>
                      <TableCell>{product.sales}</TableCell>
                      <TableCell className="font-bold text-green-600">{product.revenue}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sellers" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Sellers</CardTitle>
              <CardDescription>Sellers with highest sales this month</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Rank</TableHead>
                    <TableHead>Seller Name</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Commission</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topSellers.map((seller) => (
                    <TableRow key={seller.rank}>
                      <TableCell>
                        <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                          {seller.rank}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{seller.name}</TableCell>
                      <TableCell>{seller.orders}</TableCell>
                      <TableCell className="font-bold text-green-600">{seller.revenue}</TableCell>
                      <TableCell className="font-bold text-blue-600">{seller.commission}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Metrics</CardTitle>
              <CardDescription>Key performance indicators for the platform</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {performanceMetrics.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{item.metric}</p>
                    <p className="text-2xl font-bold mt-1">{item.value}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Change</p>
                    <p
                      className={`text-lg font-bold ${item.trend.startsWith("+") || (item.trend.startsWith("-") && !item.metric.includes("Return")) ? "text-green-600" : "text-green-600"}`}
                    >
                      {item.trend}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
