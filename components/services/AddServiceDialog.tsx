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
import { Plus, Upload } from "lucide-react"

const sectors = [
  {
    name: "Transporte",
    subSectors: [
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
    ],
  },
  {
    name: "Telecomunicaciones",
    subSectors: [
      "Instalación Cámaras",
      "Soporte de Equipos de Comunicación",
      "Distribución de Internet",
      "Instalación de Equipos Tecnológicos",
      "Otros",
    ],
  },
  {
    name: "Contratistas",
    subSectors: [
      "Obras Civiles",
      "Obras Electromecánicas",
      "Obras Menores",
      "Obras de Saneamiento",
      "Obras de Infraestructura",
      "Mantenimiento de Vías",
      "Otros",
    ],
  },
  {
    name: "Consultoría",
    subSectors: ["Monitoreo", "Asesoría", "Elaboración de Planos", "Elaboración de Plan SSOT", "Otros"],
  },
  {
    name: "Educación",
    subSectors: ["Cursos", "Conferencias", "Diplomados", "Maestrías", "Capacitaciones", "Otros"],
  },
  { name: "Otros", subSectors: ["Otros"] },
]

interface AddServiceDialogProps {
  onAddService?: (service: any) => void
}

export function AddServiceDialog({ onAddService }: AddServiceDialogProps) {
  const [selectedSector, setSelectedSector] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    sector: "",
    subSector: "",
    currency: "PEN",
    amount: "",
    description: "",
  })

  const handleSectorChange = (value: string) => {
    setSelectedSector(value)
    setFormData({ ...formData, sector: value, subSector: "" })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.sector || !formData.amount) {
      alert("Por favor complete los campos obligatorios")
      return
    }

    const newService = {
      id: Date.now(),
      name: formData.name,
      sector: formData.sector,
      subSector: formData.subSector,
      price: `S/ ${Number.parseFloat(formData.amount).toLocaleString("es-PE", { minimumFractionDigits: 2 })}`,
      description: formData.description,
      status: "Activo",
      createdAt: new Date().toISOString(),
    }

    if (onAddService) {
      onAddService(newService)
    }

    setFormData({
      name: "",
      sector: "",
      subSector: "",
      currency: "PEN",
      amount: "",
      description: "",
    })
    setSelectedSector(null)
    setOpen(false)
  }

  const currentSubSectors = sectors.find((s) => s.name === selectedSector)?.subSectors || []

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Crear Servicio
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl w-[95%] bg-white rounded-xl border shadow-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-bold text-slate-900">Añadir Nuevo Servicio</DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            Complete la información para registrar un nuevo servicio.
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
                    <Label htmlFor="name" className="text-sm font-semibold text-slate-700">
                      Nombre del Servicio *
                    </Label>
                    <Input
                      id="name"
                      placeholder="Ej: Transporte de Carga"
                      className="h-11 bg-white border-slate-200"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sector" className="text-sm font-semibold text-slate-700">
                      Sector *
                    </Label>
                    <Select onValueChange={handleSectorChange}>
                      <SelectTrigger id="sector" className="h-11 bg-white border-slate-200">
                        <SelectValue placeholder="Seleccione un sector" />
                      </SelectTrigger>
                      <SelectContent>
                        {sectors.map((sector) => (
                          <SelectItem key={sector.name} value={sector.name}>
                            {sector.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sub-sector" className="text-sm font-semibold text-slate-700">
                      Sub-Sector
                    </Label>
                    <Select
                      disabled={!selectedSector}
                      onValueChange={(value) => setFormData({ ...formData, subSector: value })}
                    >
                      <SelectTrigger id="sub-sector" className="h-11 bg-white border-slate-200">
                        <SelectValue placeholder="Seleccione un sub-sector" />
                      </SelectTrigger>
                      <SelectContent>
                        {currentSubSectors.map((subSector) => (
                          <SelectItem key={subSector} value={subSector}>
                            {subSector}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount" className="text-sm font-semibold text-slate-700">
                      Monto (S/) *
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="500.00"
                      className="h-11 bg-white border-slate-200"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    />
                    <p className="text-xs text-slate-500">Formato: S/ 500.00</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-semibold text-slate-700">
                    Descripción
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Breve descripción del servicio..."
                    className="min-h-[100px] bg-white border-slate-200 resize-none"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">Imágenes (Opcional)</Label>
                  <div className="flex items-center justify-center w-full">
                    <Label
                      htmlFor="dropzone-file-service"
                      className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <Upload className="w-6 h-6 text-slate-500" />
                        <p className="text-xs text-slate-500 mt-1">
                          <span className="font-semibold">Click para subir</span> o arrastrar
                        </p>
                      </div>
                      <Input id="dropzone-file-service" type="file" className="hidden" multiple />
                    </Label>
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
                    <Plus className="h-4 w-4 mr-2" />
                    Guardar Servicio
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
