import { Cloud, Shield, Zap, Server, Globe, TrendingUp, CheckCircle, Target } from 'lucide-react';

function InfoSection() {
  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 animate-scaleIn">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl">
            <Target className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">Our Purpose</h2>
        </div>
        <div className="prose max-w-none">
          <p className="text-lg text-slate-700 leading-relaxed mb-4">
            Audio Format Converter was built to solve a common problem: the need to convert audio files
            between different formats quickly and reliably. Whether you're a musician, podcaster, content
            creator, or just someone who needs to convert audio files, our platform makes it simple and
            accessible.
          </p>
          <p className="text-lg text-slate-700 leading-relaxed">
            We leverage modern cloud technology to provide fast, secure, and high-quality audio conversion
            without requiring any software installation. Simply upload your file, select your desired format,
            and download your converted audio in seconds.
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl shadow-lg border border-blue-200 p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="bg-white p-3 rounded-xl shadow-md">
            <Cloud className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800">Cloud Implementation Benefits</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-lg">Scalable Performance</h3>
                <p className="text-slate-600">
                  Cloud infrastructure automatically scales to handle any number of conversions
                  simultaneously, ensuring consistent performance even during peak usage times. No waiting,
                  no slowdowns.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="bg-cyan-100 p-3 rounded-lg flex-shrink-0">
                <Server className="w-6 h-6 text-cyan-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-lg">No Installation Required</h3>
                <p className="text-slate-600">
                  Process audio files directly in your browser without downloading software. Cloud processing
                  means your device stays lightweight while powerful servers handle the heavy lifting.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-lg flex-shrink-0">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-lg">Enhanced Security</h3>
                <p className="text-slate-600">
                  Cloud infrastructure provides enterprise-grade security with encrypted data transmission,
                  secure processing environments, and automatic file deletion after conversion to protect
                  your privacy.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                <Globe className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-lg">Global Accessibility</h3>
                <p className="text-slate-600">
                  Access the converter from anywhere in the world on any device. Cloud deployment ensures
                  low latency through distributed servers and 99.9% uptime availability.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-lg flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-lg">Cost Efficiency</h3>
                <p className="text-slate-600">
                  Pay-as-you-grow cloud model eliminates expensive hardware investments. Resources are
                  allocated dynamically, ensuring optimal cost-effectiveness and reduced operational expenses.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-slate-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-start gap-4">
              <div className="bg-pink-100 p-3 rounded-lg flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2 text-lg">Automatic Updates</h3>
                <p className="text-slate-600">
                  Always access the latest features and conversion algorithms without manual updates. Cloud
                  deployment enables instant feature rollouts and continuous improvements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Why Cloud Architecture Matters</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <p className="text-slate-700">
              <span className="font-semibold">Processing Power:</span> Cloud servers provide significantly
              more processing power than typical personal computers, enabling faster conversions of large
              files.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <p className="text-slate-700">
              <span className="font-semibold">Cross-Platform Compatibility:</span> Works seamlessly on
              Windows, Mac, Linux, and mobile devices without platform-specific installations.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <p className="text-slate-700">
              <span className="font-semibold">Disaster Recovery:</span> Cloud infrastructure includes
              automatic backups and redundancy, ensuring service continuity even in case of hardware failures.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <p className="text-slate-700">
              <span className="font-semibold">Environmental Impact:</span> Shared cloud resources are more
              energy-efficient than individual computing, reducing carbon footprint per conversion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InfoSection;
