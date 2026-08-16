import { CheckCircle2, Download, Share2, Sparkles, ShieldCheck } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

function CertificateView() {
  const handlePrint = () => window.print();

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: 'Imbiyow Technology Certificate', text: 'I earned this certificate through Imbiyow Technology.' });
      return;
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText('I earned this certificate through Imbiyow Technology.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Button onClick={handlePrint}>
          <span className="flex items-center gap-2"><Download className="h-4 w-4" /> Download / Print</span>
        </Button>
        <Button variant="outline" onClick={handleShare}>
          <span className="flex items-center gap-2"><Share2 className="h-4 w-4" /> Share certificate</span>
        </Button>
      </div>

      <Card className="border border-primary-100 bg-gradient-to-br from-white via-primary-50 to-accent-50 p-8">
        <div className="rounded-[36px] border border-primary-200 bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-600">Imbiyow Technology</p>
              <h1 className="text-3xl font-semibold text-slate-900">Certificate of Completion</h1>
            </div>
            <div className="rounded-full bg-primary-100 p-3 text-primary-700">
              <Sparkles className="h-6 w-6" />
            </div>
          </div>

          <div className="mt-8 space-y-5 text-center">
            <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Verified by admin
            </div>
            <p className="text-lg text-slate-600">This certificate is awarded to</p>
            <h2 className="text-4xl font-semibold text-slate-900">Amina Hassan</h2>
            <p className="text-lg text-slate-600">for successfully completing</p>
            <h3 className="text-2xl font-semibold text-primary-700">Full-Stack Web Development Bootcamp</h3>
            <p className="text-sm text-slate-500">Completed on August 7, 2026</p>
          </div>

          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="h-16 w-40 rounded-full border-b-2 border-slate-400" />
              <p className="mt-2 text-sm font-semibold text-slate-700">Authorized Signature</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-primary-600" /> Verification Code
              </div>
              <p className="mt-1">IMB-2026-84A9</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default CertificateView;
