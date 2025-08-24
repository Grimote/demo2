"use client"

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
import { Plus, CalendarIcon, CreditCard } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

export function AddPaymentDialog() {
  const [date, setDate] = useState<Date>()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg">
          <Plus className="h-4 w-4 mr-2" />
          Registrar Pago
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-[95%] bg-white/90 backdrop-blur-sm rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-green-600" />
            Registrar Nuevo Pago
          </DialogTitle>
          <DialogDescription className="text-slate-500 text-sm">
            Complete la información para registrar un nuevo pago en el sistema.
          </DialogDescription>
        </DialogHeader>

        <div className="flex justify-center">
          <div className="w-full max-w-3xl space-y-4 max-h-[70vh] overflow-y-auto px-2 no-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="supplier" className="text-sm font-medium text-slate-700">
                  Proveedor
                </Label>
                <Select>
                  <SelectTrigger id="supplier" className="h-10">
                    <SelectValue placeholder="Seleccione un proveedor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="constructora-moderna">Constructora Moderna S.A.C.</SelectItem>
                    <SelectItem value="suministros-industriales">Suministros Industriales E.I.R.L.</SelectItem>
                    <SelectItem value="tecnologia-avanzada">Tecnología Avanzada S.R.L.</SelectItem>
                    <SelectItem value="logistica-rapida">Logística Rápida E.I.R.L.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="invoice" className="text-sm font-medium text-slate-700">
                  Número de Factura
                </Label>
                <Input id="invoice" placeholder="Ej: F001-2025" className="h-10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-sm font-medium text-slate-700">
                  Monto del Pago
                </Label>
                <Input id="amount" type="number" placeholder="45,000.00" className="h-10" />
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
                <Label htmlFor="payment-date" className="text-sm font-medium text-slate-700">
                  Fecha de Pago
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal h-10",
                        !date && "text-muted-foreground",
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date ? format(date, "PPP") : <span>Seleccione una fecha</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status" className="text-sm font-medium text-slate-700">
                  Estado del Pago
                </Label>
                <Select>
                  <SelectTrigger id="status" className="h-10">
                    <SelectValue placeholder="Seleccione estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="completado">✅ Completado</SelectItem>
                    <SelectItem value="procesando">🔄 Procesando</SelectItem>
                    <SelectItem value="pendiente">⏳ Pendiente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="payment-method" className="text-sm font-medium text-slate-700">
                  Método de Pago
                </Label>
                <Select>
                  <SelectTrigger id="payment-method" className="h-10">
                    <SelectValue placeholder="Seleccione un método de pago" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transferencia">🏦 Transferencia Bancaria</SelectItem>
                    <SelectItem value="tarjeta-credito">💳 Tarjeta de Crédito</SelectItem>
                    <SelectItem value="efectivo">💵 Efectivo</SelectItem>
                    <SelectItem value="yape-plin">📱 Yape/Plin</SelectItem>
                    <SelectItem value="otro">🔧 Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-sm font-medium text-slate-700">
                Notas Adicionales
              </Label>
              <Textarea
                id="notes"
                placeholder="Añadir cualquier nota o referencia sobre el pago..."
                className="min-h-[100px] resize-none"
              />
            </div>
          </div>
        </div>

        <DialogFooter className="pt-4">
          <Button
            type="submit"
            className="w-full h-11 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            <CreditCard className="h-4 w-4 mr-2" />
            Guardar Pago
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
