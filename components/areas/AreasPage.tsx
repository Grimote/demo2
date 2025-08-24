"use client"

import { useState } from "react"
import { Target, Users, Activity, Calculator, Monitor, Edit, TrendingUp, UserCheck, Gavel } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AddAreaDialog } from "./AddAreaDialog"

export function AreasPage() {
  const [internalAreas, setInternalAreas] = useState([
    {
      id: 1,
      name: "CEO/GERENCIA GENERAL",
      description: "Define estrategias, toma decisiones y supervisa el funcionamiento general",
      icon: Target,
      staff: 1,
      positions: ["CEO", "Director Ejecutivo", "Presidente Ejecutivo"],
      permissions: ["Administrador Total", "Acceso Completo", "Configuración Global"],
    },
    {
      id: 2,
      name: "SUB GERENCIA LEGAL",
      description: "Vicepresidencia de Asuntos Legales y gestión contractual",
      icon: Gavel,
      staff: 8,
      positions: [
        "Gerente de Contratos",
        "Coordinador de Contratos",
        "Abogados Especialistas",
        "Abogados Jr de Redacción",
      ],
      permissions: ["Gestión Legal", "Contratos", "Documentos Legales"],
    },
    {
      id: 3,
      name: "SUB GERENCIA DE RRHH",
      description: "Vicepresidencia de Recursos Humanos y gestión del talento",
      icon: Users,
      staff: 12,
      positions: [
        "Gerente de Relaciones Laborales",
        "Jefe de Nuevos Talentos",
        "Jefe de Capacitación",
        "Administración de Personal",
      ],
      permissions: ["Gestión RRHH", "Nóminas", "Capacitación", "Evaluaciones"],
    },
    {
      id: 4,
      name: "SUB GERENCIA DE NUEVOS NEGOCIOS",
      description: "Vicepresidencia de Nuevos Negocios e innovación",
      icon: TrendingUp,
      staff: 15,
      positions: ["Gerente de Innovación", "Gerente de Alianzas", "Gerente de Expansión", "Administración Marketing"],
      permissions: ["Nuevos Negocios", "Marketing", "Alianzas", "Expansión"],
    },
    {
      id: 5,
      name: "SUB GERENCIA DE ADMINISTRACIÓN Y FINANZAS",
      description: "Vicepresidencia de Administración y Finanzas corporativas",
      icon: Calculator,
      staff: 18,
      positions: [
        "Gerente de Finanzas",
        "Gerente de Contabilidad",
        "Gerente de Abastecimiento",
        "Gerente de Fiscalización",
      ],
      permissions: ["Finanzas", "Contabilidad", "Compras", "Tesorería", "Control"],
    },
    {
      id: 6,
      name: "SUB GERENCIA DE OPERACIONES",
      description: "Vicepresidencia de Operaciones y producción",
      icon: Activity,
      staff: 25,
      positions: [
        "Gerente de Producción",
        "Gerente de Logística",
        "Gerente de Mantenimiento",
        "Gerente de Atención al Cliente",
      ],
      permissions: ["Operaciones", "Producción", "Logística", "Calidad", "Atención Cliente"],
    },
    {
      id: 7,
      name: "SUB GERENCIA DE TECNOLOGÍA",
      description: "Vicepresidencia de Tecnologías e infraestructura",
      icon: Monitor,
      staff: 15,
      positions: [
        "Gerente de Infraestructura",
        "Gerente de Desarrollo",
        "Gerente de Ciberseguridad",
        "Soporte de Ayuda",
      ],
      permissions: ["Tecnología", "Desarrollo", "Seguridad", "Soporte TI", "Proyectos TI"],
    },
    {
      id: 8,
      name: "ASISTENTES EJECUTIVOS",
      description: "Soporte ejecutivo y asistencia personal",
      icon: UserCheck,
      staff: 6,
      positions: ["Asistente de Gerencia", "Asistente Ejecutivo", "Asistente Personal del CEO"],
      permissions: ["Asistencia Ejecutiva", "Agenda", "Documentación", "Coordinación"],
    },
  ])

  const handleAddArea = (newArea: any) => {
    const areaWithId = {
      ...newArea,
      id: Date.now(),
      staff: Number.parseInt(newArea.staff) || 1,
    }
    setInternalAreas([areaWithId, ...internalAreas])
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Áreas Internas</h2>
          <p className="text-slate-600 mt-1">
            Organigrama y funciones del equipo interno - Estructura organizacional configurable
          </p>
        </div>
        <AddAreaDialog onAdd={handleAddArea} />
      </div>

      {/* Internal Areas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {internalAreas.map((area) => {
          const Icon = area.icon
          return (
            <Card
              key={area.id}
              className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <Badge variant="outline">{area.staff} personas</Badge>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{area.name}</h3>
                <p className="text-sm text-slate-600 mb-3">{area.description}</p>

                <div className="mb-3">
                  <p className="text-xs font-medium text-slate-700 mb-1">Posiciones:</p>
                  <div className="flex flex-wrap gap-1">
                    {area.positions.slice(0, 2).map((position, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {position}
                      </Badge>
                    ))}
                    {area.positions.length > 2 && (
                      <Badge variant="secondary" className="text-xs">
                        +{area.positions.length - 2} más
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button size="sm" className="flex-1">
                    <Users className="h-4 w-4 mr-2" />
                    Ver Equipo
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Organizational Chart */}
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Organigrama Empresarial</CardTitle>
          <CardDescription>Estructura organizacional jerárquica con permisos configurables</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-6">
            {/* CEO Level */}
            <div className="flex items-center justify-center">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <Target className="h-6 w-6" />
                  <div>
                    <h3 className="font-bold">CEO/GERENCIA GENERAL</h3>
                    <p className="text-sm text-blue-100">Dirección Ejecutiva</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-Gerencias Level */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {internalAreas.slice(1, -1).map((area) => {
                const Icon = area.icon
                return (
                  <div key={area.id} className="bg-slate-100 p-4 rounded-lg text-center">
                    <Icon className="h-5 w-5 mx-auto mb-2 text-slate-600" />
                    <h4 className="font-semibold text-sm text-slate-900">{area.name}</h4>
                    <p className="text-xs text-slate-600">{area.staff} personas</p>
                    <div className="mt-2">
                      <Badge variant="outline" className="text-xs">
                        {area.positions.length} posiciones
                      </Badge>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Asistentes Level */}
            <div className="flex justify-center">
              <div className="bg-emerald-100 p-4 rounded-lg text-center">
                <UserCheck className="h-5 w-5 mx-auto mb-2 text-emerald-600" />
                <h4 className="font-semibold text-sm text-slate-900">ASISTENTES EJECUTIVOS</h4>
                <p className="text-xs text-slate-600">6 personas</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
