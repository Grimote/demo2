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
import { Plus, Upload, FileText } from "lucide-react"

const sectors = [
  {
    name: "Sector Primario",
    subSectors: [
      "Agricultura",
      "Ganadería",
      "Minería",
      "Pesca",
      "Areneras",
      "Silvicultura",
      "Piscicultura",
      "Apicultura",
      "Caza",
      "Petroleó",
      "Acuicultura",
      "Otros",
    ],
  },
  {
    name: "Sector Secundario",
    subSectors: [
      "Artesanía",
      "Construcción",
      "Industria Textil",
      "Producción Energética",
      "Refinería",
      "Agroindustria",
      "Industria Manufacturera",
      "Otros",
    ],
  },
  {
    name: "Sector Terciario",
    subSectors: [
      "Comercio",
      "Turismo y Hotelería",
      "Restaurantes",
      "Salud",
      "Educación",
      "Finanzas",
      "Transporte",
      "Comunicación",
      "Entretenimiento",
      "Servicios Personales",
      "Administración publica",
      "Publicidad y Marketing",
      "Distribución Editorial",
      "Tiendas por Apartamento",
      "Servicios de Limpieza",
      "Servicios Legales",
      "Recursos Humanos",
      "Servicios Técnicos",
      "Combustible",
      "Otros",
    ],
  },
  {
    name: "Sector Cuarto",
    subSectors: [
      "Empresas certificadoras",
      "Cooperativas sociales",
      "Startups de Impacto",
      "Fundaciones",
      "Instituciones Hibridas",
      "Otros",
    ],
  },
  {
    name: "Sector Quinto",
    subSectors: [
      "Trabajo Doméstico No Remunerado",
      "Servicios Publico Sin fines de Lucro",
      "Educación Publica",
      "ONGs",
      "Otros",
    ],
  },
  { name: "Otros", subSectors: ["Opción a crear su propio sector"] },
]

const initialDocuments = [
  { id: 1, name: "FICHA RUC" },
  { id: 2, name: "COPIA LITERAL" },
  { id: 3, name: "ANEXO 2" },
  { id: 4, name: "ANEXO 3" },
  { id: 5, name: "DECLARACION JURADA" },
]

interface AddSupplierDialogProps {
  onAddSupplier?: (supplier: any) => void
}

export function AddSupplierDialog({ onAddSupplier }: AddSupplierDialogProps) {
  const [selectedSector, setSelectedSector] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    razonSocial: "",
    ruc: "",
    sector: "",
    subSector: "",
  })

  const handleSectorChange = (value: string) => {
    setSelectedSector(value)
    setFormData({ ...formData, sector: value, subSector: "" })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.razonSocial || !formData.ruc || !formData.sector) {
      alert("Por favor complete los campos obligatorios")
      return
    }

    const newSupplier = {
      id: Date.now(),
      name: formData.razonSocial,
      ruc: formData.ruc,
      sector: formData.sector,
      subSector: formData.subSector,
      status: "Activo",
      createdAt: new Date().toISOString(),
    }

    if (onAddSupplier) {
      onAddSupplier(newSupplier)
    }

    setFormData({
      razonSocial: "",
      ruc: "",
      sector: "",
      subSector: "",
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
          Nuevo Proveedor
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl w-[95%] bg-white rounded-xl border shadow-2xl max-h-[90vh] overflow-hidden">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-xl font-bold text-slate-900">Añadir Nuevo Proveedor</DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            Complete la información para registrar un nuevo proveedor.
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
                    <Label htmlFor="razon-social" className="text-sm font-semibold text-slate-700">
                      Razón Social *
                    </Label>
                    <Input
                      id="razon-social"
                      placeholder="Ej: Constructora Moderna S.A.C."
                      className="h-11 bg-white border-slate-200"
                      value={formData.razonSocial}
                      onChange={(e) => setFormData({ ...formData, razonSocial: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ruc" className="text-sm font-semibold text-slate-700">
                      RUC *
                    </Label>
                    <Input
                      id="ruc"
                      placeholder="Ej: 20547896321"
                      className="h-11 bg-white border-slate-200"
                      value={formData.ruc}
                      onChange={(e) => setFormData({ ...formData, ruc: e.target.value })}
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
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-slate-700">Imagen de Referencia (Opcional)</Label>
                  <div className="flex items-center justify-center w-full">
                    <Label
                      htmlFor="dropzone-file-supplier"
                      className="flex flex-col items-center justify-center w-full h-24 border-2 border-slate-300 border-dashed rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <Upload className="w-6 h-6 text-slate-500" />
                        <p className="text-xs text-slate-500 mt-1">
                          <span className="font-semibold">Click para subir</span> o arrastrar
                        </p>
                      </div>
                      <Input id="dropzone-file-supplier" type="file" className="hidden" />
                    </Label>
                  </div>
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
                        <Button variant="outline" size="sm" asChild>
                          <Label htmlFor={`doc-${doc.id}`} className="cursor-pointer">
                            <Upload className="h-3 w-3 mr-1.5" />
                            Cargar
                            <Input id={`doc-${doc.id}`} type="file" className="hidden" />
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
                    <Plus className="h-4 w-4 mr-2" />
                    Guardar Proveedor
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
