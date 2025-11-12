"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Edit, Trash2, ChevronDown, ChevronRight, ArrowLeft, Tag, X } from "lucide-react"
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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface Category {
  id: string
  name: string
  subcategories: Category[]
  productsCount: number
}

export function CategoryManagement() {
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState("")
  const [selectedCategoryPath, setSelectedCategoryPath] = useState<Category[]>([])

  // Sample 3-level nested category structure
  const [categories, setCategories] = useState<Category[]>([
    {
      id: "CAT-001",
      name: "Electronics",
      productsCount: 245,
      subcategories: [
        {
          id: "CAT-002",
          name: "Mobile Phones",
          productsCount: 80,
          subcategories: [
            { id: "CAT-003", name: "Smartphones", productsCount: 60, subcategories: [] },
            { id: "CAT-004", name: "Feature Phones", productsCount: 20, subcategories: [] },
          ],
        },
        {
          id: "CAT-005",
          name: "Audio",
          productsCount: 45,
          subcategories: [
            { id: "CAT-006", name: "Headphones", productsCount: 25, subcategories: [] },
            { id: "CAT-007", name: "Speakers", productsCount: 20, subcategories: [] },
          ],
        },
      ],
    },
    {
      id: "CAT-008",
      name: "Fashion",
      productsCount: 567,
      subcategories: [
        {
          id: "CAT-009",
          name: "Men's Clothing",
          productsCount: 234,
          subcategories: [
            { id: "CAT-010", name: "Shirts", productsCount: 120, subcategories: [] },
            { id: "CAT-011", name: "Pants", productsCount: 114, subcategories: [] },
          ],
        },
        {
          id: "CAT-012",
          name: "Women's Clothing",
          productsCount: 333,
          subcategories: [
            { id: "CAT-013", name: "Dresses", productsCount: 150, subcategories: [] },
            { id: "CAT-014", name: "Tops", productsCount: 183, subcategories: [] },
          ],
        },
      ],
    },
    {
      id: "CAT-015",
      name: "Home & Garden",
      productsCount: 189,
      subcategories: [
        { id: "CAT-016", name: "Furniture", productsCount: 90, subcategories: [] },
        { id: "CAT-017", name: "Decor", productsCount: 99, subcategories: [] },
      ],
    },
  ])

  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({})

  const toggleSection = (id: string) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleCategoryClick = (category: Category) => {
    setSelectedCategoryPath([...selectedCategoryPath, category])
  }

  const handleBackClick = () => {
    setSelectedCategoryPath(selectedCategoryPath.slice(0, -1))
  }

  const getCurrentCategories = () => {
    if (selectedCategoryPath.length === 0) {
      return categories
    }
    return selectedCategoryPath[selectedCategoryPath.length - 1].subcategories
  }

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) return

    const newCategory: Category = {
      id: `CAT-${Date.now()}`,
      name: newCategoryName,
      productsCount: 0,
      subcategories: [],
    }

    if (selectedCategoryPath.length === 0) {
      setCategories([...categories, newCategory])
    } else {
      // Add to current level (would need proper state update logic in production)
      const lastCategory = selectedCategoryPath[selectedCategoryPath.length - 1]
      lastCategory.subcategories.push(newCategory)
      setCategories([...categories])
    }

    setNewCategoryName("")
    setIsAddCategoryOpen(false)
  }

  const handleDeleteCategory = (categoryId: string) => {
    // Delete logic would go here
    console.log("[v0] Delete category:", categoryId)
  }

  const currentLevel = selectedCategoryPath.length + 1
  const currentCategories = getCurrentCategories()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Category Hierarchy</h1>
          <p className="text-muted-foreground mt-1">Manage unlimited nested category levels</p>
        </div>
        <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Category</DialogTitle>
              <DialogDescription>
                {selectedCategoryPath.length === 0
                  ? "Create a new main category section"
                  : `Add subcategory to "${selectedCategoryPath[selectedCategoryPath.length - 1].name}"`}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="category-name">Category Name</Label>
                <Input
                  id="category-name"
                  placeholder="Enter category name"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsAddCategoryOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddCategory}>Create Category</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Breadcrumb Navigation */}
      {selectedCategoryPath.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setSelectedCategoryPath([])}>
              All Categories
            </Button>
            {selectedCategoryPath.map((cat, index) => (
              <div key={cat.id} className="flex items-center gap-2">
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedCategoryPath(selectedCategoryPath.slice(0, index + 1))}
                >
                  {cat.name}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Category Level Display */}
      <div className="flex items-center gap-2">
        {selectedCategoryPath.length > 0 && (
          <Button variant="outline" size="sm" onClick={handleBackClick}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
        )}
        <Badge variant="secondary">Level {currentLevel}</Badge>
      </div>

      {/* Categories Display */}
      {selectedCategoryPath.length === 0 ? (
        // Main Categories - Collapsible Sections
        <div className="grid gap-4">
          {categories.map((category) => (
            <Card key={category.id}>
              <Collapsible open={openSections[category.id]} onOpenChange={() => toggleSection(category.id)}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          {openSections[category.id] ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </CollapsibleTrigger>
                      <div>
                        <CardTitle className="text-xl">{category.name}</CardTitle>
                        <CardDescription>{category.productsCount} total products</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteCategory(category.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CollapsibleContent>
                  <CardContent>
                    {category.subcategories.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {category.subcategories.map((sub) => (
                          <Badge
                            key={sub.id}
                            variant="outline"
                            className="px-3 py-2 text-sm cursor-pointer hover:bg-accent transition-colors"
                            onClick={() => handleCategoryClick(category)}
                          >
                            <Tag className="h-3 w-3 mr-1.5" />
                            {sub.name}
                            <span className="ml-2 text-xs text-muted-foreground">({sub.productsCount})</span>
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No subcategories yet</p>
                    )}
                  </CardContent>
                </CollapsibleContent>
              </Collapsible>
            </Card>
          ))}
        </div>
      ) : (
        // Subcategories - Tag Display
        <Card>
          <CardHeader>
            <CardTitle>{selectedCategoryPath[selectedCategoryPath.length - 1].name} - Subcategories</CardTitle>
            <CardDescription>Click on any tag to view its subcategories</CardDescription>
          </CardHeader>
          <CardContent>
            {currentCategories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {currentCategories.map((cat) => (
                  <div key={cat.id} className="relative group">
                    <Badge
                      variant="outline"
                      className="px-3 py-2 text-sm cursor-pointer hover:bg-accent transition-colors pr-8"
                      onClick={() => handleCategoryClick(cat)}
                    >
                      <Tag className="h-3 w-3 mr-1.5" />
                      {cat.name}
                      <span className="ml-2 text-xs text-muted-foreground">
                        ({cat.productsCount}){cat.subcategories.length > 0 && ` • ${cat.subcategories.length} sub`}
                      </span>
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6 absolute right-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteCategory(cat.id)
                      }}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No subcategories in this level. Click "Add Category" to create one.
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
