"use client"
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
import { Plus, Upload, FileText, FolderPlus } from "lucide-react"

const initialDocuments = [
  { id: 1, name: "Acta de Constitución" },
  { id: 2, name: "Plan de Proyecto" },
  { id: 3, name: "Estudio de Viabilidad" },
  { id: 4, name: "Contrato Principal" },
]

export function AddProjectDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Iniciar Proyecto
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-[95%] bg-white/90 backdrop-blur-sm rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FolderPlus className="h-5 w-5 text-purple-600" />
            Iniciar Nuevo Proyecto
          </DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            Complete la información para dar inicio a un nuevo proyecto.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center">
          <div className="w-full max-w-3xl space-y-4 max-h-[70vh] overflow-y-auto px-2 no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="project-name" className="text-sm font-medium text-slate-700">
                  Nombre del Proyecto
                </Label>
                <Input id="project-name" placeholder="Ej: Construcción Torre Empresarial" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project-id" className="text-sm font-medium text-slate-700">
                  ID del Proyecto
                </Label>
                <Input id="project-id" placeholder="Ej: P004" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget" className="text-sm font-medium text-slate-700">
                  Presupuesto
                </Label>
                <Input id="budget" type="number" placeholder="2,500,000.00" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency" className="text-sm font-medium text-slate-700">
                  Moneda
                </Label>
                <Select>
                  <SelectTrigger id="currency" className="h-10">
                    <SelectValue placeholder="Moneda" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PEN">S/ (Soles Peruanos)</SelectItem>
                    <SelectItem value="USD">$ (Dólares)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status" className="text-sm font-medium text-slate-700">
                  Estado Inicial
                </Label>
                <Select>
                  <SelectTrigger id="status" className="h-10">
                    <SelectValue placeholder="Seleccione estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planificacion">📋 Planificación</SelectItem>
                    <SelectItem value="en-progreso">🚀 En Progreso</SelectItem>
                    <SelectItem value="monitoreo">👁️ Monitoreo</SelectItem>
                    <SelectItem value="completado">✅ Completado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="progress" className="text-sm font-medium text-slate-700">
                  Progreso Inicial (%)
                </Label>
                <Input id="progress" type="number" placeholder="5" defaultValue={5} className="h-10" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                Descripción del Proyecto
              </Label>
              <Textarea
                id="description"
                placeholder="Breve descripción de los objetivos y alcance del proyecto..."
                className="min-h-[100px] resize-none"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium text-slate-700">Documentos Iniciales</Label>
              <div className="space-y-2">
                {initialDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-3 bg-slate-50/50 rounded-lg border border-slate-200/50"
                  >
                    <div className="flex items-center space-x-3">
                      <FileText className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium text-slate-700">{doc.name}</span>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Label htmlFor={`doc-project-${doc.id}`} className="cursor-pointer">
                        <Upload className="h-3 w-3 mr-1.5" />
                        Cargar
                        <Input id={`doc-project-${doc.id}`} type="file" className="hidden" />
                      </Label>
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="link" size="sm" className="p-0 h-auto text-blue-600">
                + Añadir otro documento
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button
            type="submit"
            className="w-full h-11 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
          >
            <FolderPlus className="h-4 w-4 mr-2" />
            Guardar Proyecto
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
