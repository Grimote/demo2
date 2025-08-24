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
import { Textarea } from "@/components/ui/textarea"
import { Plus, Zap, BarChart3, TrendingUp } from "lucide-react"

const dashboardServices = [
  "Análisis Ejecutivo",
  "Monitoreo de KPIs",
  "Gestión de Proyectos",
  "Seguimiento Financiero",
  "Control de Inventario",
  "Gestión de Recursos Humanos",
  "Análisis de Ventas",
  "Monitoreo de Operaciones",
  "Gestión de Clientes",
  "Análisis de Mercado",
  "Planificación Estratégica",
  "Otros",
]

interface AddDashboardServiceDialogProps {
  onAddService?: (service: any) => void
}

export function AddDashboardServiceDialog({ onAddService }: AddDashboardServiceDialogProps) {
  const [formData, setFormData] = useState({
    serviceType: "",
    name: "",
    status: "",
    activeIndicators: "",
    amount: "",
    priority: "",
    description: "",
  })
  const [open, setOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.serviceType || !formData.name) {
      alert("Por favor complete los campos obligatorios")
      return
    }

    const newService = {
      id: Date.now().toString(),
      serviceType: formData.serviceType,
      name: formData.name,
      status: formData.status || "pendiente",
      activeIndicators: Number.parseInt(formData.activeIndicators) || 0,
      amount: formData.amount
        ? `S/ ${Number.parseFloat(formData.amount).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : "S/ 0.00",
      priority: formData.priority || "media",
      description: formData.description,
      createdAt: new Date().toISOString(),
    }

    if (onAddService) {
      onAddService(newService)
    }

    // Reset form and close dialog
    setFormData({
      serviceType: "",
      name: "",
      status: "",
      activeIndicators: "",
      amount: "",
      priority: "",
      description: "",
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg border-0 text-white font-semibold">
          <Zap className="h-4 w-4 mr-2" />
          Acceso Directo
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-[95%] bg-white rounded-xl border shadow-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
            <BarChart3 className="h-6 w-6 text-emerald-600" />
            Dashboard - Acceso Directo
          </DialogTitle>
          <DialogDescription className="text-slate-600 text-base">
            Configure rápidamente un nuevo servicio de dashboard ejecutivo con acceso inmediato
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center px-2">
          <div className="w-full max-w-3xl">
            <form onSubmit={handleSubmit}>
              <div
                className="space-y-6 max-h-[60vh] overflow-y-auto px-2 scrollbar-hide"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {/* Quick Access Buttons */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-slate-50 rounded-lg">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-12 flex-col gap-1 bg-white hover:bg-slate-50"
                  >
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-xs">KPIs</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-12 flex-col gap-1 bg-white hover:bg-slate-50"
                  >
                    <BarChart3 className="h-4 w-4" />
                    <span className="text-xs">Reportes</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-12 flex-col gap-1 bg-white hover:bg-slate-50"
                  >
                    <Zap className="h-4 w-4" />
                    <span className="text-xs">Análisis</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-12 flex-col gap-1 bg-white hover:bg-slate-50"
                  >
                    <Plus className="h-4 w-4" />
                    <span className="text-xs">Nuevo</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="service-type" className="text-sm font-semibold text-slate-700">
                        Tipo de Servicio *
                      </Label>
                      <Select onValueChange={(value) => setFormData({ ...formData, serviceType: value })}>
                        <SelectTrigger id="service-type" className="h-11 bg-white border-slate-200">
                          <SelectValue placeholder="Seleccione un tipo de servicio" />
                        </SelectTrigger>
                        <SelectContent>
                          {dashboardServices.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-semibold text-slate-700">
                        Nombre Específico *
                      </Label>
                      <Input
                        id="name"
                        placeholder="Ej: Dashboard de Ventas Mensuales"
                        className="h-11 bg-white border-slate-200"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="status" className="text-sm font-semibold text-slate-700">
                        Estado
                      </Label>
                      <Select onValueChange={(value) => setFormData({ ...formData, status: value })}>
                        <SelectTrigger id="status" className="h-11 bg-white border-slate-200">
                          <SelectValue placeholder="Seleccione estado" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="activo">🟢 Activo</SelectItem>
                          <SelectItem value="pendiente">🟡 Pendiente</SelectItem>
                          <SelectItem value="cerrado">🔴 Cerrado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="active-orders" className="text-sm font-semibold text-slate-700">
                        Indicadores Activos
                      </Label>
                      <Input
                        id="active-orders"
                        type="number"
                        placeholder="Ej: 12"
                        className="h-11 bg-white border-slate-200"
                        value={formData.activeIndicators}
                        onChange={(e) => setFormData({ ...formData, activeIndicators: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="amount" className="text-sm font-semibold text-slate-700">
                        Presupuesto (S/)
                      </Label>
                      <Input
                        id="amount"
                        type="number"
                        step="0.01"
                        placeholder="5000.00"
                        className="h-11 bg-white border-slate-200"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      />
                      <p className="text-xs text-slate-500">Formato: S/ 5,000.00</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="priority" className="text-sm font-semibold text-slate-700">
                        Prioridad
                      </Label>
                      <Select onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                        <SelectTrigger id="priority" className="h-11 bg-white border-slate-200">
                          <SelectValue placeholder="Seleccione prioridad" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="alta">🔴 Alta</SelectItem>
                          <SelectItem value="media">🟡 Media</SelectItem>
                          <SelectItem value="baja">🟢 Baja</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-semibold text-slate-700">
                    Descripción del Servicio
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Breve descripción del servicio de dashboard ejecutivo..."
                    className="min-h-[100px] bg-white border-slate-200 resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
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
                    className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Crear Dashboard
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
