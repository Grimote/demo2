"use client"

import type React from "react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Package } from "lucide-react"

interface AddInventoryProductDialogProps {
  onAddProduct?: (product: any) => void
}

export function AddInventoryProductDialog({ onAddProduct }: AddInventoryProductDialogProps) {
  const [formData, setFormData] = useState({
    productName: "",
    sector: "",
    currentStock: "",
    minStock: "",
    value: "",
    category: "",
  })
  const [open, setOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.productName || !formData.currentStock || !formData.minStock) {
      alert("Por favor complete los campos obligatorios")
      return
    }

    const newProduct = {
      id: Date.now(),
      name: formData.productName,
      category: formData.category || formData.sector,
      currentStock: formData.currentStock,
      minStock: formData.minStock,
      price: formData.value
        ? `S/ ${Number.parseFloat(formData.value).toLocaleString("es-PE", { minimumFractionDigits: 2 })}`
        : "S/ 0.00",
      sector: formData.sector,
    }

    if (onAddProduct) {
      onAddProduct(newProduct)
    }

    setFormData({
      productName: "",
      sector: "",
      currentStock: "",
      minStock: "",
      value: "",
      category: "",
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Agregar Producto
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl w-[95%] bg-white rounded-xl border shadow-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
            <Package className="h-5 w-5 text-blue-600" />
            Añadir Producto al Inventario
          </DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            Complete la información para registrar un nuevo producto en el inventario.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center px-2">
          <div className="w-full max-w-2xl">
            <form onSubmit={handleSubmit}>
              <div
                className="space-y-4 max-h-[60vh] overflow-y-auto px-2 scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="product-name" className="text-sm font-semibold text-slate-700">
                      Nombre del Producto *
                    </Label>
                    <Input
                      id="product-name"
                      placeholder="Ej: Cascos de Seguridad"
                      className="h-11 bg-white border-slate-200"
                      value={formData.productName}
                      onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sector" className="text-sm font-semibold text-slate-700">
                      Sector
                    </Label>
                    <Input
                      id="sector"
                      placeholder="Ej: Construcción"
                      className="h-11 bg-white border-slate-200"
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="current-stock" className="text-sm font-semibold text-slate-700">
                      Stock Actual *
                    </Label>
                    <Input
                      id="current-stock"
                      type="number"
                      placeholder="Ej: 15"
                      className="h-11 bg-white border-slate-200"
                      value={formData.currentStock}
                      onChange={(e) => setFormData({ ...formData, currentStock: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="min-stock" className="text-sm font-semibold text-slate-700">
                      Stock Mínimo *
                    </Label>
                    <Input
                      id="min-stock"
                      type="number"
                      placeholder="Ej: 50"
                      className="h-11 bg-white border-slate-200"
                      value={formData.minStock}
                      onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="value" className="text-sm font-semibold text-slate-700">
                      Valor Unitario (S/)
                    </Label>
                    <Input
                      id="value"
                      type="number"
                      step="0.01"
                      placeholder="45.00"
                      className="h-11 bg-white border-slate-200"
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    />
                    <p className="text-xs text-slate-500">Formato: S/ 45.00</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category" className="text-sm font-semibold text-slate-700">
                      Categoría
                    </Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, category: value })}>
                      <SelectTrigger id="category" className="h-11 bg-white border-slate-200">
                        <SelectValue placeholder="Seleccione una categoría" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Seguridad">Equipos de Seguridad</SelectItem>
                        <SelectItem value="Herramientas">Herramientas</SelectItem>
                        <SelectItem value="Construcción">Materiales de Construcción</SelectItem>
                        <SelectItem value="Tecnología">Equipos Tecnológicos</SelectItem>
                        <SelectItem value="Oficina">Suministros de Oficina</SelectItem>
                        <SelectItem value="Otros">Otros</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <DialogFooter className="pt-6 border-t border-slate-200">
                <div className="flex gap-3 w-full sm:w-auto">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 sm:flex-none bg-transparent"
                    onClick={() => setOpen(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 sm:flex-none bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold"
                  >
                    <Package className="h-4 w-4 mr-2" />
                    Guardar Producto
                  </Button>
                </div>
              </DialogFooter>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
