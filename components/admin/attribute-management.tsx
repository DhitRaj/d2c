"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, Tag, X, ChevronRight } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

interface Attribute {
  id: string
  name: string
  slug: string
  categoryPath: string[]
  type: "free-input" | "dropdown"
  comment: string
  values?: AttributeValue[]
}

interface AttributeValue {
  id: string
  attributeId: string
  name: string
  slug: string
  comment: string
  categoryPath: string[]
}

interface Brand {
  id: string
  name: string
  slug: string
  comment: string
}

const mockCategories = {
  Electronics: {
    "Mobile Phones": {
      Smartphones: {},
      "Feature Phones": {},
    },
    Audio: {
      Headphones: {},
      Speakers: {},
    },
    Computers: {
      Laptops: {},
      Desktops: {},
    },
  },
  Fashion: {
    "Men's Clothing": {
      Shirts: {},
      Pants: {},
      Shoes: {},
    },
    "Women's Clothing": {
      Dresses: {},
      Tops: {},
      Bottoms: {},
    },
  },
}

export function AttributeManagement({ initialTab = "alpha" }: { initialTab?: string }) {
  const [activeTab, setActiveTab] = useState(initialTab)
  const [isAddAttributeOpen, setIsAddAttributeOpen] = useState(false)
  const [isAddValueOpen, setIsAddValueOpen] = useState(false)
  const [newKeyword, setNewKeyword] = useState("")
  const [isAddBrandOpen, setIsAddBrandOpen] = useState(false)
  const [brandForm, setBrandForm] = useState({ name: "", slug: "", comment: "" })

  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedCategoriesForValue, setSelectedCategoriesForValue] = useState<string[]>([])

  const [attributeForm, setAttributeForm] = useState({
    name: "",
    slug: "",
    type: "free-input" as "free-input" | "dropdown",
    comment: "",
  })

  const [valueForm, setValueForm] = useState({
    attributeId: "",
    name: "",
    slug: "",
    comment: "",
  })

  const [alphaAttributes, setAlphaAttributes] = useState<Attribute[]>([
    {
      id: "A1",
      name: "Color",
      slug: "color",
      categoryPath: ["Electronics", "Mobile Phones", "Smartphones"],
      type: "free-input",
      comment: "Enter product color",
    },
    {
      id: "A2",
      name: "Material",
      slug: "material",
      categoryPath: ["Fashion", "Men's Clothing", "Shirts"],
      type: "dropdown",
      comment: "Select material type",
    },
  ])

  const [betaAttributes, setBetaAttributes] = useState<Attribute[]>([
    {
      id: "B1",
      name: "Screen Size",
      slug: "screen-size",
      categoryPath: ["Electronics", "Mobile Phones", "Smartphones"],
      type: "dropdown",
      comment: "Display screen size in inches",
    },
    {
      id: "B2",
      name: "Storage",
      slug: "storage",
      categoryPath: ["Electronics", "Mobile Phones", "Smartphones"],
      type: "dropdown",
      comment: "Internal storage capacity",
    },
    {
      id: "B3",
      name: "RAM",
      slug: "ram",
      categoryPath: ["Electronics", "Computers", "Laptops"],
      type: "dropdown",
      comment: "Random Access Memory",
    },
  ])

  const [attributeValues, setAttributeValues] = useState<AttributeValue[]>([
    {
      id: "V1",
      attributeId: "A2",
      name: "Cotton",
      slug: "cotton",
      comment: "100% Cotton fabric",
      categoryPath: ["Fashion", "Men's Clothing", "Shirts"],
    },
    {
      id: "V2",
      attributeId: "A2",
      name: "Polyester",
      slug: "polyester",
      comment: "Polyester blend",
      categoryPath: ["Fashion", "Men's Clothing", "Shirts"],
    },
    {
      id: "V3",
      attributeId: "B1",
      name: "6.1 inches",
      slug: "6-1-inches",
      comment: "Standard smartphone screen size",
      categoryPath: ["Electronics", "Mobile Phones", "Smartphones"],
    },
    {
      id: "V4",
      attributeId: "B2",
      name: "128GB",
      slug: "128gb",
      comment: "128 Gigabytes storage",
      categoryPath: ["Electronics", "Mobile Phones", "Smartphones"],
    },
  ])

  const [brands, setBrands] = useState<Brand[]>([
    { id: "BR1", name: "Apple", slug: "apple", comment: "Apple Inc. - Premium electronics brand" },
    { id: "BR2", name: "Samsung", slug: "samsung", comment: "Samsung Electronics - Korean tech giant" },
    { id: "BR3", name: "Nike", slug: "nike", comment: "Nike - Sportswear and athletic gear" },
  ])

  const [keywordTags, setKeywordTags] = useState<string[]>([
    "battery",
    "screen size",
    "processor",
    "RAM",
    "storage",
    "camera",
    "weight",
  ])

  const getAvailableCategories = (level: number, selectedPath: string[]) => {
    let current: any = mockCategories
    for (let i = 0; i < level; i++) {
      if (selectedPath[i] && current[selectedPath[i]]) {
        current = current[selectedPath[i]]
      }
    }
    return Object.keys(current)
  }

  const handleCategorySelect = (level: number, value: string, isForValue = false) => {
    const setter = isForValue ? setSelectedCategoriesForValue : setSelectedCategories
    const current = isForValue ? [...selectedCategoriesForValue] : [...selectedCategories]

    current[level] = value
    setter(current.slice(0, level + 1))
  }

  const handleAddAttribute = () => {
    const newAttribute: Attribute = {
      id: `A${Date.now()}`,
      ...attributeForm,
      categoryPath: selectedCategories,
    }
    setAlphaAttributes([...alphaAttributes, newAttribute])
    setAttributeForm({ name: "", slug: "", type: "free-input", comment: "" })
    setSelectedCategories([])
    setIsAddAttributeOpen(false)
  }

  const handleAddValue = () => {
    const newValue: AttributeValue = {
      id: `V${Date.now()}`,
      ...valueForm,
      categoryPath: selectedCategoriesForValue,
    }
    setAttributeValues([...attributeValues, newValue])
    setValueForm({ attributeId: "", name: "", slug: "", comment: "" })
    setSelectedCategoriesForValue([])
    setIsAddValueOpen(false)
  }

  const handleAddKeywords = () => {
    if (!newKeyword.trim()) return
    const keywords = newKeyword
      .split(",")
      .map((k) => k.trim())
      .filter((k) => k)
    setKeywordTags([...keywordTags, ...keywords])
    setNewKeyword("")
  }

  const handleDeleteKeyword = (keyword: string) => {
    setKeywordTags(keywordTags.filter((k) => k !== keyword))
  }

  const handleAddBrand = () => {
    const newBrand: Brand = {
      id: `BR${Date.now()}`,
      ...brandForm,
    }
    setBrands([...brands, newBrand])
    setBrandForm({ name: "", slug: "", comment: "" })
    setIsAddBrandOpen(false)
  }

  const handleDeleteBrand = (id: string) => {
    setBrands(brands.filter((b) => b.id !== id))
  }

  const getAttributesForCategory = (categoryPath: string[], attributeType: "alpha" | "beta") => {
    const attributes = attributeType === "alpha" ? alphaAttributes : betaAttributes
    return attributes.filter(
      (attr) =>
        attr.categoryPath.length === categoryPath.length &&
        attr.categoryPath.every((cat, idx) => cat === categoryPath[idx]),
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Attributes & Values</h1>
        <p className="text-muted-foreground mt-1">Manage product attributes across category hierarchy</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="inline-flex h-10 items-center justify-center rounded-md bg-transparent p-0 gap-2">
          <TabsTrigger
            value="alpha"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary/20 bg-transparent text-primary hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
          >
            Alpha Attributes
          </TabsTrigger>
          <TabsTrigger
            value="beta"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary/20 bg-transparent text-primary hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
          >
            Beta Attributes
          </TabsTrigger>
          <TabsTrigger
            value="keywords"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary/20 bg-transparent text-primary hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
          >
            Master Keywords
          </TabsTrigger>
          <TabsTrigger
            value="brands"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary/20 bg-transparent text-primary hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
          >
            Brands
          </TabsTrigger>
          <TabsTrigger
            value="manage-values"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary/20 bg-transparent text-primary hover:bg-primary/10 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary"
          >
            Manage Values
          </TabsTrigger>
        </TabsList>

        {/* Alpha Attributes */}
        <TabsContent value="alpha" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Alpha Attributes</h2>
              <p className="text-sm text-muted-foreground">
                Input-based and dropdown attributes assigned to specific categories
              </p>
            </div>
            <div className="flex gap-2">
              <Dialog open={isAddAttributeOpen} onOpenChange={setIsAddAttributeOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Add Attribute
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Attribute</DialogTitle>
                    <DialogDescription>Create an attribute for a specific category path</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Select Category (up to 4 levels)</Label>
                      <div className="space-y-2">
                        {[0, 1, 2, 3].map((level) => {
                          const availableCategories = getAvailableCategories(level, selectedCategories)
                          if (availableCategories.length === 0 && level > 0) return null

                          return (
                            <div key={level} className="flex items-center gap-2">
                              {level > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                              <Select
                                value={selectedCategories[level] || ""}
                                onValueChange={(value) => handleCategorySelect(level, value)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder={`Level ${level + 1} Category`} />
                                </SelectTrigger>
                                <SelectContent>
                                  {availableCategories.map((cat) => (
                                    <SelectItem key={cat} value={cat}>
                                      {cat}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )
                        })}
                      </div>
                      {selectedCategories.length > 0 && (
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <span>Selected:</span>
                          <span className="font-medium">{selectedCategories.join(" > ")}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="attr-name">Name of Attribute</Label>
                      <Input
                        id="attr-name"
                        placeholder="e.g., Screen Size, Brand, Material"
                        value={attributeForm.name}
                        onChange={(e) => setAttributeForm({ ...attributeForm, name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="attr-slug">Slug for Attribute</Label>
                      <Input
                        id="attr-slug"
                        placeholder="e.g., screen-size, brand, material"
                        value={attributeForm.slug}
                        onChange={(e) => setAttributeForm({ ...attributeForm, slug: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="attr-type">Type</Label>
                      <Select
                        value={attributeForm.type}
                        onValueChange={(value: "free-input" | "dropdown") =>
                          setAttributeForm({ ...attributeForm, type: value })
                        }
                      >
                        <SelectTrigger id="attr-type">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="free-input">Free Input</SelectItem>
                          <SelectItem value="dropdown">Dropdown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="attr-comment">Comment</Label>
                      <Textarea
                        id="attr-comment"
                        placeholder="Additional notes or instructions"
                        value={attributeForm.comment}
                        onChange={(e) => setAttributeForm({ ...attributeForm, comment: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddAttributeOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={handleAddAttribute}
                      disabled={!attributeForm.name || selectedCategories.length === 0}
                    >
                      Create Attribute
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={isAddValueOpen} onOpenChange={setIsAddValueOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Value for Attribute
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add Value for Attribute</DialogTitle>
                    <DialogDescription>Add a value option for a dropdown attribute</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Select Categories</Label>
                      <div className="space-y-2">
                        {[0, 1, 2, 3].map((level) => {
                          const availableCategories = getAvailableCategories(level, selectedCategoriesForValue)
                          if (availableCategories.length === 0 && level > 0) return null

                          return (
                            <div key={level} className="flex items-center gap-2">
                              {level > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                              <Select
                                value={selectedCategoriesForValue[level] || ""}
                                onValueChange={(value) => handleCategorySelect(level, value, true)}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder={`Level ${level + 1} Category`} />
                                </SelectTrigger>
                                <SelectContent>
                                  {availableCategories.map((cat) => (
                                    <SelectItem key={cat} value={cat}>
                                      {cat}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                          )
                        })}
                      </div>
                      {selectedCategoriesForValue.length > 0 && (
                        <div className="text-sm text-muted-foreground flex items-center gap-1">
                          <span>Selected:</span>
                          <span className="font-medium">{selectedCategoriesForValue.join(" > ")}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="select-attribute">Select Attribute</Label>
                      <Select
                        value={valueForm.attributeId}
                        onValueChange={(value) => setValueForm({ ...valueForm, attributeId: value })}
                        disabled={selectedCategoriesForValue.length === 0}
                      >
                        <SelectTrigger id="select-attribute">
                          <SelectValue placeholder="Choose an attribute" />
                        </SelectTrigger>
                        <SelectContent>
                          {getAttributesForCategory(selectedCategoriesForValue, "alpha")
                            .filter((attr) => attr.type === "dropdown")
                            .map((attr) => (
                              <SelectItem key={attr.id} value={attr.id}>
                                {attr.name}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="value-name">Name of Value</Label>
                      <Input
                        id="value-name"
                        placeholder="e.g., Apple, Samsung, Red, Blue"
                        value={valueForm.name}
                        onChange={(e) => setValueForm({ ...valueForm, name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="value-slug">Slug</Label>
                      <Input
                        id="value-slug"
                        placeholder="e.g., apple, samsung, red, blue"
                        value={valueForm.slug}
                        onChange={(e) => setValueForm({ ...valueForm, slug: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="value-comment">Comment</Label>
                      <Textarea
                        id="value-comment"
                        placeholder="Additional notes"
                        value={valueForm.comment}
                        onChange={(e) => setValueForm({ ...valueForm, comment: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddValueOpen(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={handleAddValue}
                      disabled={!valueForm.name || !valueForm.attributeId || selectedCategoriesForValue.length === 0}
                    >
                      Add Value
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="grid gap-4">
            {alphaAttributes.map((attr) => (
              <Card key={attr.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{attr.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {attr.type === "free-input" ? "Free Input" : "Dropdown"}
                        </Badge>
                        <span className="text-xs">{attr.categoryPath.join(" > ")}</span>
                      </CardDescription>
                      <p className="text-sm text-muted-foreground mt-1">Slug: {attr.slug}</p>
                      {attr.comment && <p className="text-sm text-muted-foreground mt-1">{attr.comment}</p>}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Beta Attributes */}
        <TabsContent value="beta" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Beta Attributes</h2>
              <p className="text-sm text-muted-foreground">
                Dropdown-based attributes for specific product specifications
              </p>
            </div>
            <div className="flex gap-2">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Attribute
              </Button>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Value for Attribute
              </Button>
            </div>
          </div>

          <div className="grid gap-4">
            {betaAttributes.map((attr) => (
              <Card key={attr.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">{attr.name}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {attr.type === "free-input" ? "Free Input" : "Dropdown"}
                        </Badge>
                        <span className="text-xs">{attr.categoryPath.join(" > ")}</span>
                      </CardDescription>
                      <p className="text-sm text-muted-foreground mt-1">Slug: {attr.slug}</p>
                      {attr.comment && <p className="text-sm text-muted-foreground mt-1">{attr.comment}</p>}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Master Keywords */}
        <TabsContent value="keywords" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold">Master Keywords (T3)</h2>
            <p className="text-sm text-muted-foreground">Universal keywords that can be used across all products</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Add Keywords</CardTitle>
              <CardDescription>
                Enter keywords separated by commas (e.g., battery, screen size, processor)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="battery, screen size, processor..."
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddKeywords()
                    }
                  }}
                />
                <Button onClick={handleAddKeywords}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>All Keywords ({keywordTags.length})</CardTitle>
              <CardDescription>Click the X to remove a keyword</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {keywordTags.map((keyword, index) => (
                  <div key={index} className="relative group">
                    <Badge variant="secondary" className="px-3 py-1.5 pr-7">
                      <Tag className="h-3 w-3 mr-1.5" />
                      {keyword}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-5 w-5 absolute right-0.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => handleDeleteKeyword(keyword)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Brands */}
        <TabsContent value="brands" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Brands Master</h2>
              <p className="text-sm text-muted-foreground">Manage all product brands across categories</p>
            </div>
            <Dialog open={isAddBrandOpen} onOpenChange={setIsAddBrandOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Brand
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Brand</DialogTitle>
                  <DialogDescription>Create a new brand in the master list</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="brand-name">Brand Name</Label>
                    <Input
                      id="brand-name"
                      placeholder="e.g., Apple, Samsung, Nike"
                      value={brandForm.name}
                      onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand-slug">Slug</Label>
                    <Input
                      id="brand-slug"
                      placeholder="e.g., apple, samsung, nike"
                      value={brandForm.slug}
                      onChange={(e) => setBrandForm({ ...brandForm, slug: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="brand-comment">Comment</Label>
                    <Textarea
                      id="brand-comment"
                      placeholder="Additional brand information"
                      value={brandForm.comment}
                      onChange={(e) => setBrandForm({ ...brandForm, comment: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddBrandOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddBrand} disabled={!brandForm.name || !brandForm.slug}>
                    Create Brand
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4">
            {brands.map((brand) => (
              <Card key={brand.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{brand.name}</CardTitle>
                      <CardDescription className="mt-1">
                        <span className="text-xs">Slug: {brand.slug}</span>
                      </CardDescription>
                      {brand.comment && <p className="text-sm text-muted-foreground mt-2">{brand.comment}</p>}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteBrand(brand.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Manage Values */}
        <TabsContent value="manage-values" className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold">Manage Values</h2>
            <p className="text-sm text-muted-foreground">All attribute values organized by category</p>
          </div>

          <div className="grid gap-4">
            {attributeValues.map((value) => {
              const attribute = alphaAttributes.find((attr) => attr.id === value.attributeId)
              return (
                <Card key={value.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-lg">{value.name}</CardTitle>
                        <CardDescription className="mt-1">
                          <div className="flex flex-col gap-1">
                            <span className="text-xs">
                              Attribute: <span className="font-medium">{attribute?.name || "Unknown"}</span>
                            </span>
                            <span className="text-xs">Category: {value.categoryPath.join(" > ")}</span>
                            <span className="text-xs">Slug: {value.slug}</span>
                          </div>
                        </CardDescription>
                        {value.comment && <p className="text-sm text-muted-foreground mt-2">{value.comment}</p>}
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
