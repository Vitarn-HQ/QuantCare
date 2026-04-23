import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Atom, Activity, Heart, Brain, Dna, Zap, Shield, Target } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'
import axios from 'axios'

const API_URL = 'http://localhost:8018'

function App() {
  const [patients, setPatients] = useState([])
  const [simulations, setSimulations] = useState(null)
  const [treatments, setTreatments] = useState([])

  useEffect(() => {
    fetchPatients()
    fetchSimulations()
    fetchTreatments()
  }, [])

  const fetchPatients = async () => {
    try {
      const response = await axios.get(`${API_URL}/patients`)
      setPatients(response.data)
    } catch (error) {
      console.error('Failed to fetch patients:', error)
    }
  }

  const fetchSimulations = async () => {
    try {
      const response = await axios.get(`${API_URL}/simulations`)
      setSimulations(response.data)
    } catch (error) {
      console.error('Failed to fetch simulations:', error)
    }
  }

  const fetchTreatments = async () => {
    try {
      const response = await axios.get(`${API_URL}/treatments`)
      setTreatments(response.data)
    } catch (error) {
      console.error('Failed to fetch treatments:', error)
    }
  }

  const efficacyData = [
    { month: 'Jan', traditional: 65, quantum: 78 },
    { month: 'Feb', traditional: 68, quantum: 82 },
    { month: 'Mar', traditional: 70, quantum: 85 },
    { month: 'Apr', traditional: 72, quantum: 88 },
    { month: 'May', traditional: 74, quantum: 91 },
    { month: 'Jun', traditional: 76, quantum: 94 }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#0d1117] to-[#0a0a0f]">
      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-pink-500/20 bg-[#0a0a0f]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Atom className="w-8 h-8 text-pink-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">
              QuantCare
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Zap className="w-4 h-4 text-pink-400" />
            <span>Quantum Medicine</span>
          </div>
        </div>
      </motion.header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-gradient-to-br from-pink-500/10 to-pink-500/5 border border-pink-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-5 h-5 text-pink-400" />
              <span className="text-gray-400 text-sm">Patients</span>
            </div>
            <p className="text-3xl font-bold text-pink-400">{simulations?.patients || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-rose-500/10 to-rose-500/5 border border-rose-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-5 h-5 text-rose-400" />
              <span className="text-gray-400 text-sm">Simulations</span>
            </div>
            <p className="text-3xl font-bold text-rose-400">{simulations?.total || 0}</p>
          </div>
          <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-red-400" />
              <span className="text-gray-400 text-sm">Accuracy</span>
            </div>
            <p className="text-3xl font-bold text-red-400">{simulations?.accuracy || 0}%</p>
          </div>
          <div className="bg-gradient-to-br from-fuchsia-500/10 to-fuchsia-500/5 border border-fuchsia-500/20 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="w-5 h-5 text-fuchsia-400" />
              <span className="text-gray-400 text-sm">Qubits</span>
            </div>
            <p className="text-3xl font-bold text-fuchsia-400">{simulations?.qubits || 0}</p>
          </div>
        </motion.div>

        {/* Patients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-pink-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-pink-400">Patient Profiles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {patients.map((patient) => (
              <motion.div
                key={patient.id}
                whileHover={{ scale: 1.01 }}
                className="bg-[#0a0a0f]/50 border border-pink-500/20 rounded-xl p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <span className="font-semibold">{patient.name}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${patient.status === 'stable' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {patient.status}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Condition</span>
                    <span>{patient.condition}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Risk Score</span>
                    <span className={patient.risk < 30 ? 'text-green-400' : patient.risk < 60 ? 'text-yellow-400' : 'text-red-400'}>{patient.risk}%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Treatment</span>
                    <span className="text-pink-400">{patient.treatment}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Efficacy Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-pink-500/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-pink-400">Treatment Efficacy Comparison</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={efficacyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
              <XAxis dataKey="month" stroke="#4a5568" />
              <YAxis stroke="#4a5568" />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0f', border: '1px solid #ec4899' }} />
              <Area type="monotone" dataKey="traditional" stroke="#6b7280" fill="#6b7280" fillOpacity={0.3} name="Traditional" />
              <Area type="monotone" dataKey="quantum" stroke="#ec4899" fill="#ec4899" fillOpacity={0.3} name="Quantum-Enhanced" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Treatments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-[#0d1117] to-[#0a0a0f] border border-pink-500/20 rounded-2xl p-8"
        >
          <h2 className="text-xl font-semibold mb-6 text-pink-400">Quantum-Enhanced Treatments</h2>
          <div className="space-y-4">
            {treatments.map((treatment, index) => (
              <div key={index} className="flex items-center gap-4 bg-[#0a0a0f]/50 rounded-lg p-4">
                <Dna className="w-5 h-5 text-pink-400" />
                <div className="flex-1">
                  <p className="font-semibold">{treatment.name}</p>
                  <p className="text-sm text-gray-400">{treatment.description}</p>
                </div>
                <span className="text-sm text-pink-400">{treatment.efficacy}% efficacy</span>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App
