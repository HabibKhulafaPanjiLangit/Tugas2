'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertTriangle, Shield, Database, Code, Lock } from 'lucide-react'

export default function SecurityTestingDashboard() {
  const [activeTest, setActiveTest] = useState<string | null>(null)

  const securityTests = [
    {
      id: 'sql-injection',
      title: 'SQL Injection Testing',
      description: 'Uji kerentanan SQL Injection pada aplikasi web',
      icon: Database,
      color: 'bg-red-500',
      risks: ['Data theft', 'Data manipulation', 'Authentication bypass', 'Database compromise']
    },
    {
      id: 'xss',
      title: 'Cross Site Scripting (XSS)',
      description: 'Uji kerentanan XSS untuk injeksi script berbahaya',
      icon: Code,
      color: 'bg-orange-500',
      risks: ['Session hijacking', 'Data theft', 'Defacement', 'Malware distribution']
    },
    {
      id: 'access-control',
      title: 'Broken Access Control',
      description: 'Uji kerentanan akses kontrol yang tidak aman',
      icon: Lock,
      color: 'bg-purple-500',
      risks: ['Unauthorized access', 'Privilege escalation', 'Data exposure', 'Function bypass']
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <div className="flex items-center justify-center mb-4">
            <Shield className="h-12 w-12 text-slate-700 mr-3" />
            <h1 className="text-4xl font-bold text-slate-800">Security Testing Lab</h1>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Aplikasi edukasi untuk mempelajari dan menguji kerentanan keamanan web yang umum ditemui
          </p>
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg max-w-2xl mx-auto">
            <div className="flex items-center text-amber-800">
              <AlertTriangle className="h-5 w-5 mr-2" />
              <span className="text-sm font-medium">
                <strong>Peringatan:</strong> Aplikasi ini hanya untuk tujuan edukasi dan pengujian yang sah.
              </span>
            </div>
          </div>
        </div>

        {/* Security Test Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {securityTests.map((test) => {
            const Icon = test.icon
            return (
              <Card key={test.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-lg ${test.color} bg-opacity-10`}>
                      <Icon className={`h-6 w-6 ${test.color.replace('bg-', 'text-')}`} />
                    </div>
                    <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                      {test.id.replace('-', ' ')}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{test.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {test.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-slate-700 mb-2">Risiko Keamanan:</h4>
                      <div className="flex flex-wrap gap-1">
                        {test.risks.map((risk, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-full"
                          >
                            {risk}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Button
                      onClick={() => setActiveTest(test.id)}
                      className="w-full mt-4"
                      variant={activeTest === test.id ? "default" : "outline"}
                    >
                      {activeTest === test.id ? 'Testing Active' : 'Start Testing'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Active Test Content */}
        {activeTest && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl">
                  {securityTests.find(t => t.id === activeTest)?.title}
                </CardTitle>
                <Button
                  variant="outline"
                  onClick={() => setActiveTest(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {activeTest === 'sql-injection' && (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-medium text-blue-900 mb-2">Apa itu SQL Injection?</h3>
                    <p className="text-blue-800 text-sm">
                      SQL Injection adalah serangan yang memungkinkan penyerang untuk mengeksekusi perintah SQL berbahaya 
                      dengan memanipulasi input yang tidak divalidasi dengan benar.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">Contoh Payload Aman:</h4>
                      <code className="text-xs bg-green-100 p-2 rounded block">
                        john.doe@example.com
                      </code>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h4 className="font-medium text-red-900 mb-2">Contoh Payload Berbahaya:</h4>
                      <code className="text-xs bg-red-100 p-2 rounded block">
                        ' OR '1'='1' --
                      </code>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-medium mb-3">Form Testing Login:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Username/Email:</label>
                        <input
                          type="text"
                          placeholder="Masukkan username atau email"
                          className="w-full p-2 border rounded-md"
                          id="sql-username"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Password:</label>
                        <input
                          type="password"
                          placeholder="Masukkan password"
                          className="w-full p-2 border rounded-md"
                          id="sql-password"
                        />
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button 
                        onClick={() => testSQLInjection()}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Test SQL Injection
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => showSafeSQLResult()}
                      >
                        Test Safe Input
                      </Button>
                    </div>
                    <div id="sql-result" className="mt-4 p-4 bg-slate-50 rounded-lg hidden">
                      {/* Results will be shown here */}
                    </div>
                  </div>
                </div>
              )}

              {activeTest === 'xss' && (
                <div className="space-y-4">
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <h3 className="font-medium text-orange-900 mb-2">Apa itu Cross Site Scripting (XSS)?</h3>
                    <p className="text-orange-800 text-sm">
                      XSS adalah serangan yang memungkinkan penyerang untuk menyisipkan script berbahaya ke halaman web 
                      yang akan dieksekusi di browser pengguna.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">Input Aman:</h4>
                      <code className="text-xs bg-green-100 p-2 rounded block">
                        Hello World
                      </code>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h4 className="font-medium text-red-900 mb-2">Input Berbahaya:</h4>
                      <code className="text-xs bg-red-100 p-2 rounded block">
                        &lt;script&gt;alert('XSS')&lt;/script&gt;
                      </code>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-medium mb-3">Form Testing Comment:</h4>
                    <div>
                      <label className="block text-sm font-medium mb-2">Comment/Komentar:</label>
                      <textarea
                        placeholder="Masukkan komentar Anda"
                        className="w-full p-2 border rounded-md h-24"
                        id="xss-comment"
                      />
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button 
                        onClick={() => testXSS()}
                        className="bg-orange-600 hover:bg-orange-700"
                      >
                        Test XSS
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => showSafeXSSResult()}
                      >
                        Test Safe Input
                      </Button>
                    </div>
                    <div id="xss-result" className="mt-4 p-4 bg-slate-50 rounded-lg hidden">
                      {/* Results will be shown here */}
                    </div>
                  </div>
                </div>
              )}

              {activeTest === 'access-control' && (
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h3 className="font-medium text-purple-900 mb-2">Apa itu Broken Access Control?</h3>
                    <p className="text-purple-800 text-sm">
                      Broken Access Control terjadi ketika pengguna dapat mengakses resource atau fungsi 
                      yang seharusnya tidak dapat mereka akses berdasarkan peran mereka.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg text-center">
                      <h4 className="font-medium text-blue-900 mb-2">Guest User</h4>
                      <p className="text-xs text-blue-800">Akses terbatas</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg text-center">
                      <h4 className="font-medium text-green-900 mb-2">Regular User</h4>
                      <p className="text-xs text-green-800">Akses standar</p>
                    </div>
                    <div className="p-4 bg-red-50 rounded-lg text-center">
                      <h4 className="font-medium text-red-900 mb-2">Admin</h4>
                      <p className="text-xs text-red-800">Akses penuh</p>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="font-medium mb-3">Simulasi Access Control:</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">User Role:</label>
                        <select 
                          className="w-full p-2 border rounded-md"
                          id="user-role"
                        >
                          <option value="guest">Guest</option>
                          <option value="user">Regular User</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Target Resource:</label>
                        <select 
                          className="w-full p-2 border rounded-md"
                          id="target-resource"
                        >
                          <option value="/public">Public Page</option>
                          <option value="/profile">User Profile</option>
                          <option value="/admin">Admin Panel</option>
                          <option value="/api/users">User List API</option>
                        </select>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button 
                        onClick={() => testAccessControl()}
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        Test Access Control
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => bypassAccessControl()}
                      >
                        Simulate Bypass Attempt
                      </Button>
                    </div>
                    <div id="access-result" className="mt-4 p-4 bg-slate-50 rounded-lg hidden">
                      {/* Results will be shown here */}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Educational Footer */}
        <div className="mt-12 p-6 bg-slate-800 text-white rounded-lg">
          <h3 className="text-lg font-semibold mb-3">📚 Panduan Pembelajaran</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">🛡️ Pencegahan SQL Injection</h4>
              <ul className="space-y-1 text-slate-300">
                <li>• Gunakan prepared statements</li>
                <li>• Validasi input pengguna</li>
                <li>• Gunakan ORM yang aman</li>
                <li>• Prinsip least privilege</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🔒 Pencegahan XSS</h4>
              <ul className="space-y-1 text-slate-300">
                <li>• Sanitasi input pengguna</li>
                <li>• Escape output HTML</li>
                <li>• Gunakan CSP headers</li>
                <li>• Validasi data di server</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🔐 Pencegahan Access Control</h4>
              <ul className="space-y-1 text-slate-300">
                <li>• Validasi setiap request</li>
                <li>• Gunakan middleware otorisasi</li>
                <li>• Implementasi RBAC</li>
                <li>• Regular security audit</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Client-side testing functions
function testSQLInjection() {
  const username = (document.getElementById('sql-username') as HTMLInputElement)?.value || '';
  const password = (document.getElementById('sql-password') as HTMLInputElement)?.value || '';
  const resultDiv = document.getElementById('sql-result');
  
  if (resultDiv) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="space-y-3">
        <h4 class="font-medium text-red-800">⚠️ SQL Injection Detected!</h4>
        <div class="bg-red-100 p-3 rounded">
          <p class="text-sm font-mono">Query: SELECT * FROM users WHERE username='${username}' AND password='${password}'</p>
        </div>
        <div class="bg-yellow-50 p-3 rounded">
          <p class="text-sm"><strong>Impact:</strong> Query berhasil dimodifikasi!</p>
          <p class="text-sm">Bypass authentication berhasil dengan payload: <code class="bg-yellow-100 px-1">' OR '1'='1' --</code></p>
        </div>
        <div class="bg-green-50 p-3 rounded">
          <p class="text-sm"><strong>✅ Solusi:</strong> Gunakan prepared statements atau parameterized queries.</p>
        </div>
      </div>
    `;
  }
}

function showSafeSQLResult() {
  const resultDiv = document.getElementById('sql-result');
  
  if (resultDiv) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="space-y-3">
        <h4 class="font-medium text-green-800">✅ Input Aman!</h4>
        <div class="bg-green-100 p-3 rounded">
          <p class="text-sm">Input telah divalidasi dan di-escape dengan benar.</p>
          <p class="text-sm">Query aman dieksekusi tanpa risiko injeksi.</p>
        </div>
        <div class="bg-blue-50 p-3 rounded">
          <p class="text-sm"><strong>💡 Best Practice:</strong> Selalu validasi dan sanitasi input sebelum memproses query database.</p>
        </div>
      </div>
    `;
  }
}

function testXSS() {
  const comment = (document.getElementById('xss-comment') as HTMLTextAreaElement)?.value || '';
  const resultDiv = document.getElementById('xss-result');
  
  if (resultDiv) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="space-y-3">
        <h4 class="font-medium text-orange-800">⚠️ XSS Vulnerability Detected!</h4>
        <div class="bg-orange-100 p-3 rounded">
          <p class="text-sm font-medium">Input yang dimasukkan:</p>
          <p class="text-sm font-mono">${comment}</p>
        </div>
        <div class="bg-red-50 p-3 rounded">
          <p class="text-sm"><strong>Impact:</strong> Script berbahaya dapat dieksekusi di browser!</p>
          <p class="text-sm">Cookie dapat dicuri, session dapat di-hijack.</p>
        </div>
        <div class="bg-green-50 p-3 rounded">
          <p class="text-sm"><strong>✅ Solusi:</strong> Escape HTML entities, gunakan CSP, validasi input.</p>
        </div>
      </div>
    `;
  }
}

function showSafeXSSResult() {
  const resultDiv = document.getElementById('xss-result');
  
  if (resultDiv) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="space-y-3">
        <h4 class="font-medium text-green-800">✅ Input Aman!</h4>
        <div class="bg-green-100 p-3 rounded">
          <p class="text-sm">Input telah di-escape dan divalidasi dengan benar.</p>
          <p class="text-sm">Tidak ada script yang dapat dieksekusi.</p>
        </div>
        <div class="bg-blue-50 p-3 rounded">
          <p class="text-sm"><strong>💡 Best Practice:</strong> Gunakan DOMPurify atau library sanitasi HTML yang terpercaya.</p>
        </div>
      </div>
    `;
  }
}

function testAccessControl() {
  const userRole = (document.getElementById('user-role') as HTMLSelectElement)?.value || 'guest';
  const targetResource = (document.getElementById('target-resource') as HTMLSelectElement)?.value || '/public';
  const resultDiv = document.getElementById('access-result');
  
  const accessMatrix = {
    guest: ['/public'],
    user: ['/public', '/profile'],
    admin: ['/public', '/profile', '/admin', '/api/users']
  };
  
  const hasAccess = accessMatrix[userRole as keyof typeof accessMatrix]?.includes(targetResource);
  
  if (resultDiv) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="space-y-3">
        <h4 class="font-medium ${hasAccess ? 'text-green-800' : 'text-red-800'}">
          ${hasAccess ? '✅ Access Granted' : '❌ Access Denied'}
        </h4>
        <div class="${hasAccess ? 'bg-green-100' : 'bg-red-100'} p-3 rounded">
          <p class="text-sm"><strong>User Role:</strong> ${userRole}</p>
          <p class="text-sm"><strong>Target Resource:</strong> ${targetResource}</p>
          <p class="text-sm"><strong>Status:</strong> ${hasAccess ? 'Diizinkan' : 'Ditolak'}</p>
        </div>
        <div class="bg-blue-50 p-3 rounded">
          <p class="text-sm"><strong>🔍 Analysis:</strong> Access control berfungsi dengan benar.</p>
          <p class="text-sm">User ${userRole} ${hasAccess ? 'memiliki' : 'tidak memiliki'} akses ke ${targetResource}.</p>
        </div>
      </div>
    `;
  }
}

function bypassAccessControl() {
  const resultDiv = document.getElementById('access-result');
  
  if (resultDiv) {
    resultDiv.classList.remove('hidden');
    resultDiv.innerHTML = `
      <div class="space-y-3">
        <h4 class="font-medium text-red-800">🚨 Bypass Attempt Detected!</h4>
        <div class="bg-red-100 p-3 rounded">
          <p class="text-sm font-medium">Cara bypass yang umum:</p>
          <ul class="text-sm space-y-1 mt-2">
            <li>• Manipulasi URL parameters</li>
            <li>• Menggunakan HTTP method yang berbeda</li>
            <li>• Exploitasi race conditions</li>
            <li>• Direct API access</li>
          </ul>
        </div>
        <div class="bg-yellow-50 p-3 rounded">
          <p class="text-sm"><strong>⚠️ Warning:</strong> Bypass berhasil dalam simulasi!</p>
          <p class="text-sm">Guest user berhasil mengakses admin panel.</p>
        </div>
        <div class="bg-green-50 p-3 rounded">
          <p class="text-sm"><strong>✅ Solusi:</strong> Implementasi proper middleware, validate every request, use RBAC.</p>
        </div>
      </div>
    `;
  }
}