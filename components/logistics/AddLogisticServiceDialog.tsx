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
import { Plus, Upload, FileText, Truck, MapPin, Package, Warehouse, Route, Network } from "lucide-react"

const logisticServices = [
  "Carga Aérea",
  "Carga Marítima",
  "Carga Terrestre",
  "Transporte de Pasajeros",
  "Alquiler de Equipos Livianos",
  "Alquiler de Equipos Pesados",
  "Alquiler de Equipos Auxiliares",
  "Alquiler de Equipos de Izaje",
  "Almacenamiento",
  "Distribución",
  "Servicio de Conductor",
  "Operador Logístico",
  "Otros",
]

const serviceIcons = {
  "Carga Aérea": Package,
  "Carga Marítima": Warehouse,
  "Carga Terrestre": Truck,
  "Transporte de Pasajeros": MapPin,
  "Alquiler de Equipos Livianos": Package,
  "Alquiler de Equipos Pesados": Warehouse,
  "Alquiler de Equipos Auxiliares": Package,
  "Alquiler de Equipos de Izaje": Warehouse,
  Almacenamiento: Warehouse,
  Distribución: Route,
  "Servicio de Conductor": MapPin,
  "Operador Logístico": Network,
  Otros: Package,
}

const initialDocuments = [
  { id: 1, name: "Guía de Remisión" },
  { id: 2, name: "Factura Comercial" },
  { id: 3, name: "Packing List" },
  { id: 4, name: "Certificado de Origen" },
]

interface AddLogisticServiceDialogProps {
  onAdd?: (service: any) => void
}

export function AddLogisticServiceDialog({ onAdd }: AddLogisticServiceDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    serviceType: "",
    name: "",
    status: "Activo",
    activeOrders: "0",
    amount: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.serviceType || !formData.amount) {
      alert("Por favor complete los campos obligatorios")
      return
    }

    const newService = {
      id: Date.now(),
      name: formData.name || formData.serviceType,
      icon: serviceIcons[formData.serviceType as keyof typeof serviceIcons] || Package,
      status: formData.status,
      orders: Number.parseInt(formData.activeOrders) || 0,
      description: formData.description || `Servicio de ${formData.serviceType}`,
      price: `S/ ${Number.parseFloat(formData.amount).toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    }

    if (onAdd) {
      onAdd(newService)
    }

    // Reset form and close dialog
    setFormData({
      serviceType: "",
      name: "",
      status: "Activo",
      activeOrders: "0",
      amount: "",
      description: "",
    })
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Servicio Logístico
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl w-[95%] bg-white rounded-xl border shadow-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-bold text-slate-900 flex items-center justify-center gap-2">
            <Truck className="h-5 w-5 text-blue-600" />
            Añadir Nuevo Servicio Logístico
          </DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            Complete la información para registrar un nuevo servicio logístico.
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
                    <Label htmlFor="service-type" className="text-sm font-semibold text-slate-700">
                      Tipo de Servicio *
                    </Label>
                    <Select onValueChange={(value) => setFormData({ ...formData, serviceType: value })}>
                      <SelectTrigger id="service-type" className="h-11 bg-white border-slate-200">
                        <SelectValue placeholder="Seleccione un tipo de servicio" />
                      </SelectTrigger>
                      <SelectContent>
                        {logisticServices.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-semibold text-slate-700">
                      Nombre Específico
                    </Label>
                    <Input
                      id="name"
                      placeholder="Ej: Carga Lima - Arequipa"
                      className="h-11 bg-white border-slate-200"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-sm font-semibold text-slate-700">
                      Estado
                    </Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData({ ...formData, status: value })}
                    >
                      <SelectTrigger id="status" className="h-11 bg-white border-slate-200">
                        <SelectValue placeholder="Seleccione estado" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Activo">🟢 Activo</SelectItem>
                        <SelectItem value="Pendiente">🟡 Pendiente</SelectItem>
                        <SelectItem value="Cerrado">🔴 Cerrado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="active-orders" className="text-sm font-semibold text-slate-700">
                      Órdenes Activas
                    </Label>
                    <Input
                      id="active-orders"
                      type="number"
                      placeholder="0"
                      className="h-11 bg-white border-slate-200"
                      value={formData.activeOrders}
                      onChange={(e) => setFormData({ ...formData, activeOrders: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="amount" className="text-sm font-semibold text-slate-700">
                      Precio (S/) *
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="150.00"
                      className="h-11 bg-white border-slate-200"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    />
                    <p className="text-xs text-slate-500">Formato: S/ 150.00</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-semibold text-slate-700">
                    Descripción
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Breve descripción del servicio logístico..."
                    className="min-h-[100px] bg-white border-slate-200 resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-slate-700">Documentos (Opcional)</Label>
                  <div className="space-y-2">
                    {initialDocuments.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-50/50 rounded-lg">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-slate-500" />
                          <span className="text-sm font-medium text-slate-700">{doc.name}</span>
                        </div>
                        <Button variant="outline" size="sm" type="button" asChild>
                          <Label htmlFor={`doc-logistic-${doc.id}`} className="cursor-pointer">
                            <Upload className="h-3 w-3 mr-1.5" />
                            Cargar
                            <Input id={`doc-logistic-${doc.id}`} type="file" className="hidden" />
                          </Label>
                        </Button>
                      </div>
                    ))}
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
                    <Truck className="h-4 w-4 mr-2" />
                    Guardar Servicio Logístico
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
