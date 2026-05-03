import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart, Users, AlertCircle, Image as ImageIcon } from 'lucide-react';

const DashboardPreview = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/20 rounded-full mix-blend-screen filter blur-[120px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Powerful <span className="text-gradient">Analytics Dashboard</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Track your API usage, monitor detection trends, and manage your account through our intuitive admin interface.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-5xl rounded-2xl glass border border-white/10 p-2 shadow-2xl"
        >
          {/* Dashboard Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5 rounded-t-xl">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="text-xs text-slate-400 font-mono">admin.deepshield.ai</div>
          </div>

          <div className="p-6 bg-[#0b0c10]/80 rounded-b-xl backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {[
                { title: 'Total Scans', value: '12,450', icon: ImageIcon, color: 'text-purple-400' },
                { title: 'Fake Detected', value: '3,210', icon: AlertCircle, color: 'text-red-400' },
                { title: 'Real Images', value: '9,240', icon: ShieldCheck, color: 'text-green-400' },
                { title: 'API Calls', value: '45.2k', icon: Users, color: 'text-blue-400' }
              ].map((stat, i) => (
                <div key={i} className="glass p-4 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-slate-400 text-sm">{stat.title}</span>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Dummy Chart Area */}
              <div className="lg:col-span-2 glass rounded-xl p-5 border border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-white font-medium">Scan Volume</h4>
                  <BarChart3 className="w-5 h-5 text-slate-400" />
                </div>
                <div className="h-48 flex items-end justify-between gap-2">
                  {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                    <div key={i} className="w-full bg-purple-500/20 rounded-t-md relative group">
                      <div 
                        className="absolute bottom-0 w-full bg-gradient-to-t from-purple-600 to-pink-500 rounded-t-md transition-all duration-500"
                        style={{ height: `${h}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Uploads Table */}
              <div className="glass rounded-xl p-5 border border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-white font-medium">Recent Results</h4>
                  <PieChart className="w-5 h-5 text-slate-400" />
                </div>
                <div className="space-y-4">
                  {[
                    { id: 'IMG_092', status: 'Fake', conf: '94%', color: 'text-red-400', bg: 'bg-red-500/10' },
                    { id: 'IMG_093', status: 'Real', conf: '98%', color: 'text-green-400', bg: 'bg-green-500/10' },
                    { id: 'IMG_094', status: 'Fake', conf: '87%', color: 'text-red-400', bg: 'bg-red-500/10' },
                    { id: 'IMG_095', status: 'Real', conf: '91%', color: 'text-green-400', bg: 'bg-green-500/10' },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                          <ImageIcon className="w-4 h-4 text-slate-400" />
                        </div>
                        <span className="text-sm text-slate-300">{row.id}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">{row.conf}</span>
                        <span className={`text-xs px-2 py-1 rounded ${row.bg} ${row.color}`}>{row.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Dummy icon not imported above
const ShieldCheck = ({className}) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>;

export default DashboardPreview;
