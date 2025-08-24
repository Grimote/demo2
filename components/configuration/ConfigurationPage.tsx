"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  Settings,
  User,
  Shield,
  Database,
  Save,
  RefreshCw,
  Bell,
  Globe,
  Users,
  Building2,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react"

export function ConfigurationPage() {
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const [autoBackup, setAutoBackup] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(false)
  const [twoFactorAuth, setTwoFactorAuth] = useState(false)
  const [autoLogout, setAutoLogout] = useState(true)

  const [companySettings, setCompanySettings] = useState({
    name: "CIMAL Technology",
    ruc: "20123456789",
    address: "Av. Javier Prado Este 123, San Isidro, Lima",
    phone: "+51 1 234-5678",
    email: "contacto@cimal.pe",
    website: "www.cimal.pe",
    currency: "PEN",
    timezone: "America/Lima",
  })

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Configuración</h1>
          <p className="text-slate-600 mt-2">Gestione las configuraciones del sistema y preferencias de usuario</p>
        </div>
        <Badge variant="outline" className="px-3 py-1">
          <Settings className="h-4 w-4 mr-2" />
          Sistema Activo
        </Badge>
      </div>

      <Tabs defaultValue="company" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 mb-6">
          <TabsTrigger value="company" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Empresa</span>
          </TabsTrigger>
          <TabsTrigger value="user" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Usuario</span>
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            <span className="hidden sm:inline">Sistema</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Seguridad</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notificaciones</span>
          </TabsTrigger>
          <TabsTrigger value="database" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">Base de Datos</span>
          </TabsTrigger>
        </TabsList>

        {/* Company Configuration Tab */}
        <TabsContent value="company" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-600" />
                Información de la Empresa
              </CardTitle>
              <CardDescription>Configure los datos principales de su empresa</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company-name">Nombre de la Empresa *</Label>
                    <Input
                      id="company-name"
                      value={companySettings.name}
                      onChange={(e) => setCompanySettings({ ...companySettings, name: e.target.value })}
                      className="bg-white border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-ruc">RUC *</Label>
                    <Input
                      id="company-ruc"
                      value={companySettings.ruc}
                      onChange={(e) => setCompanySettings({ ...companySettings, ruc: e.target.value })}
                      className="bg-white border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-phone">Teléfono</Label>
                    <Input
                      id="company-phone"
                      value={companySettings.phone}
                      onChange={(e) => setCompanySettings({ ...companySettings, phone: e.target.value })}
                      className="bg-white border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-email">Correo Corporativo</Label>
                    <Input
                      id="company-email"
                      type="email"
                      value={companySettings.email}
                      onChange={(e) => setCompanySettings({ ...companySettings, email: e.target.value })}
                      className="bg-white border-slate-200"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="company-address">Dirección</Label>
                    <Textarea
                      id="company-address"
                      value={companySettings.address}
                      onChange={(e) => setCompanySettings({ ...companySettings, address: e.target.value })}
                      className="bg-white border-slate-200 min-h-[100px] resize-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-website">Sitio Web</Label>
                    <Input
                      id="company-website"
                      value={companySettings.website}
                      onChange={(e) => setCompanySettings({ ...companySettings, website: e.target.value })}
                      className="bg-white border-slate-200"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="currency">Moneda</Label>
                      <Select
                        value={companySettings.currency}
                        onValueChange={(value) => setCompanySettings({ ...companySettings, currency: value })}
                      >
                        <SelectTrigger className="bg-white border-slate-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PEN">🇵🇪 Sol Peruano (S/)</SelectItem>
                          <SelectItem value="USD">🇺🇸 Dólar (USD)</SelectItem>
                          <SelectItem value="EUR">🇪🇺 Euro (EUR)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Zona Horaria</Label>
                      <Select
                        value={companySettings.timezone}
                        onValueChange={(value) => setCompanySettings({ ...companySettings, timezone: value })}
                      >
                        <SelectTrigger className="bg-white border-slate-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="America/Lima">Lima (UTC-5)</SelectItem>
                          <SelectItem value="America/New_York">Nueva York (UTC-5)</SelectItem>
                          <SelectItem value="Europe/Madrid">Madrid (UTC+1)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Configuration Tab */}
        <TabsContent value="user" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-blue-600" />
                  Perfil de Usuario
                </CardTitle>
                <CardDescription>Personalice su información de perfil</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="user-name">Nombre Completo *</Label>
                    <Input id="user-name" placeholder="Juan Pérez" className="bg-white border-slate-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="user-email">Correo Electrónico *</Label>
                    <Input
                      id="user-email"
                      type="email"
                      placeholder="juan@empresa.com"
                      className="bg-white border-slate-200"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-role">Cargo/Posición</Label>
                  <Select>
                    <SelectTrigger className="bg-white border-slate-200">
                      <SelectValue placeholder="Seleccione su cargo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ceo">CEO/Gerencia General</SelectItem>
                      <SelectItem value="manager">Gerente</SelectItem>
                      <SelectItem value="supervisor">Supervisor</SelectItem>
                      <SelectItem value="analyst">Analista</SelectItem>
                      <SelectItem value="assistant">Asistente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="user-department">Departamento</Label>
                  <Input
                    id="user-department"
                    placeholder="Administración y Finanzas"
                    className="bg-white border-slate-200"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-emerald-600" />
                  Permisos y Accesos
                </CardTitle>
                <CardDescription>Configure los permisos de usuario</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Label>Módulos Habilitados</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Dashboard Ejecutivo</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Gestión de Inventario</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Reportes Financieros</span>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Administración de Usuarios</span>
                      <Switch />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* System Configuration Tab */}
        <TabsContent value="system" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-emerald-600" />
                Configuración del Sistema
              </CardTitle>
              <CardDescription>Ajustes generales y preferencias del sistema</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="system-language">Idioma del Sistema</Label>
                    <Select defaultValue="es">
                      <SelectTrigger className="bg-white border-slate-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">🇪🇸 Español</SelectItem>
                        <SelectItem value="en">🇺🇸 English</SelectItem>
                        <SelectItem value="pt">🇧🇷 Português</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="date-format">Formato de Fecha</Label>
                    <Select defaultValue="dd/mm/yyyy">
                      <SelectTrigger className="bg-white border-slate-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                        <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                        <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="number-format">Formato Numérico</Label>
                    <Select defaultValue="es-pe">
                      <SelectTrigger className="bg-white border-slate-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es-pe">1,234.56 (Perú)</SelectItem>
                        <SelectItem value="en-us">1,234.56 (US)</SelectItem>
                        <SelectItem value="de-de">1.234,56 (Alemania)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <Separator />
                  <div className="space-y-3">
                    <Label>Preferencias de Interfaz</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">Modo Oscuro</span>
                          <p className="text-xs text-slate-500">Cambiar tema de la interfaz</p>
                        </div>
                        <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">Animaciones</span>
                          <p className="text-xs text-slate-500">Habilitar transiciones suaves</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">Sonidos del Sistema</span>
                          <p className="text-xs text-slate-500">Reproducir alertas sonoras</p>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Configuration Tab */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  Seguridad de Cuenta
                </CardTitle>
                <CardDescription>Gestione la seguridad de su cuenta</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Contraseña Actual</Label>
                  <div className="relative">
                    <Input
                      id="current-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      className="bg-white border-slate-200 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="new-password">Nueva Contraseña</Label>
                    <Input
                      id="new-password"
                      type="password"
                      placeholder="••••••••"
                      className="bg-white border-slate-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirmar Contraseña</Label>
                    <Input
                      id="confirm-password"
                      type="password"
                      placeholder="••••••••"
                      className="bg-white border-slate-200"
                    />
                  </div>
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <p>• Mínimo 8 caracteres</p>
                  <p>• Al menos una mayúscula y minúscula</p>
                  <p>• Al menos un número y un símbolo</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-5 w-5 text-orange-600" />
                  Configuraciones de Acceso
                </CardTitle>
                <CardDescription>Configure las opciones de seguridad avanzada</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-sm font-medium">Autenticación de dos factores</span>
                      <p className="text-xs text-slate-500">Verificación adicional por SMS/Email</p>
                    </div>
                    <Switch checked={twoFactorAuth} onCheckedChange={setTwoFactorAuth} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-sm font-medium">Cerrar sesión automáticamente</span>
                      <p className="text-xs text-slate-500">Después de 30 minutos de inactividad</p>
                    </div>
                    <Switch checked={autoLogout} onCheckedChange={setAutoLogout} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-sm font-medium">Recordar dispositivo</span>
                      <p className="text-xs text-slate-500">No solicitar 2FA en este dispositivo</p>
                    </div>
                    <Switch />
                  </div>
                </div>
                <Separator />
                <div className="space-y-2">
                  <Label>Sesiones Activas</Label>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2 bg-slate-50 rounded">
                      <div>
                        <p className="text-sm font-medium">Dispositivo Actual</p>
                        <p className="text-xs text-slate-500">Chrome en Windows • Lima, Perú</p>
                      </div>
                      <Badge variant="outline" className="text-green-600">
                        Activa
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Notifications Configuration Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-blue-600" />
                Configuración de Notificaciones
              </CardTitle>
              <CardDescription>Personalice cómo y cuándo recibir notificaciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>Canales de Notificación</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">Notificaciones en Pantalla</span>
                          <p className="text-xs text-slate-500">Mostrar alertas en la aplicación</p>
                        </div>
                        <Switch checked={notifications} onCheckedChange={setNotifications} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">Correo Electrónico</span>
                          <p className="text-xs text-slate-500">Enviar notificaciones por email</p>
                        </div>
                        <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">SMS</span>
                          <p className="text-xs text-slate-500">Mensajes de texto para alertas críticas</p>
                        </div>
                        <Switch checked={smsNotifications} onCheckedChange={setSmsNotifications} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>Tipos de Notificación</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Inventario bajo stock</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Nuevos pedidos</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Pagos pendientes</span>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Reportes programados</span>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Actualizaciones del sistema</span>
                        <Switch />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Database Configuration Tab */}
        <TabsContent value="database" className="space-y-6">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5 text-purple-600" />
                Configuración de Base de Datos
              </CardTitle>
              <CardDescription>Gestione copias de seguridad y mantenimiento de la base de datos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Información de la Base de Datos</Label>
                    <div className="space-y-2">
                      <div className="flex justify-between p-3 bg-slate-50 rounded">
                        <span className="text-sm font-medium">Última Copia de Seguridad</span>
                        <span className="text-sm text-slate-600">15 Enero 2025 - 14:30</span>
                      </div>
                      <div className="flex justify-between p-3 bg-slate-50 rounded">
                        <span className="text-sm font-medium">Tamaño de la Base de Datos</span>
                        <span className="text-sm text-slate-600">2.4 GB</span>
                      </div>
                      <div className="flex justify-between p-3 bg-slate-50 rounded">
                        <span className="text-sm font-medium">Registros Totales</span>
                        <span className="text-sm text-slate-600">45,678</span>
                      </div>
                      <div className="flex justify-between p-3 bg-slate-50 rounded">
                        <span className="text-sm font-medium">Estado de Conexión</span>
                        <Badge variant="outline" className="text-green-600">
                          Conectado
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <Label>Configuraciones de Backup</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-sm font-medium">Copia de Seguridad Automática</span>
                          <p className="text-xs text-slate-500">Realizar backup diario a las 2:00 AM</p>
                        </div>
                        <Switch checked={autoBackup} onCheckedChange={setAutoBackup} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="backup-frequency">Frecuencia de Backup</Label>
                        <Select defaultValue="daily">
                          <SelectTrigger className="bg-white border-slate-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hourly">Cada hora</SelectItem>
                            <SelectItem value="daily">Diario</SelectItem>
                            <SelectItem value="weekly">Semanal</SelectItem>
                            <SelectItem value="monthly">Mensual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="retention-days">Días de Retención</Label>
                        <Select defaultValue="30">
                          <SelectTrigger className="bg-white border-slate-200">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="7">7 días</SelectItem>
                            <SelectItem value="30">30 días</SelectItem>
                            <SelectItem value="90">90 días</SelectItem>
                            <SelectItem value="365">1 año</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="bg-transparent">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Crear Backup Ahora
                </Button>
                <Button variant="outline" className="bg-transparent">
                  <Database className="h-4 w-4 mr-2" />
                  Optimizar Base de Datos
                </Button>
                <Button variant="outline" className="bg-transparent">
                  <Globe className="h-4 w-4 mr-2" />
                  Verificar Conexión
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-end gap-4 pt-6 border-t border-slate-200">
        <Button variant="outline" className="bg-transparent">
          Restablecer Configuración
        </Button>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
          <Save className="h-4 w-4 mr-2" />
          Guardar Configuración
        </Button>
      </div>
    </div>
  )
}
