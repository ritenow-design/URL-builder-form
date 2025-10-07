import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Calendar, Link, Settings, Database, Clock, Filter, Edit, Save, X } from 'lucide-react';
import { mockData, baseUrl } from '../mock';

const CognosUrlBuilder = () => {
    // Base parameters state
  const [baseParams, setBaseParams] = useState({
    baseUrl: 'https://mrdwdev.ca.analytics.ibm.com/bi/',
    perspective: 'authoring',
    id: 'i1F395CEAFE6F4978B5F37832D6E95F7D',
    objRef: 'i1F395CEAFE6F4978B5F37832D6E95F7D',
    action: 'run',
    format: 'HTML',
    runPrompt: 'false'
  });
  
  const [isEditingBaseParams, setIsEditingBaseParams] = useState(false);

  const [formData, setFormData] = useState({
    // Properties
    division: '',
    region: '',
    country: '',
    
    // Timeframe & Metrics
    timeFrame: '',
    currency: 'USD',
    revenue: true,
    selectedMetrics: [],
    customStartDate: '',
    customEndDate: '',
    reportContent: 'Summary',
    
    // Filters & Content
    segmentation: 'All',
    marketCategory: 'All',
    weeklyCut: 'Sunday',
    loa: 'All',
    tier1: 7,
    tier2: 30,
    tier3: 999,
    roomCategory: 'All',
    
    // Output
    outputFormat: 'Display'
  });

  const [generatedUrl, setGeneratedUrl] = useState('');
  const [availableRegions, setAvailableRegions] = useState([]);
  const [availableCountries, setAvailableCountries] = useState([]);

  // Update regions when division changes
  useEffect(() => {
    if (formData.division) {
      setAvailableRegions(mockData.regions[formData.division] || []);
      setFormData(prev => ({ ...prev, region: '', country: '' }));
    }
  }, [formData.division]);

  // Update countries when region changes
  useEffect(() => {
    if (formData.region) {
      setAvailableCountries(mockData.countries[formData.region] || []);
      setFormData(prev => ({ ...prev, country: '' }));
    }
  }, [formData.region]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMetricToggle = (metric) => {
    setFormData(prev => ({
      ...prev,
      selectedMetrics: prev.selectedMetrics.includes(metric)
        ? prev.selectedMetrics.filter(m => m !== metric)
        : [...prev.selectedMetrics, metric]
    }));
  };

  const handleBaseParamChange = (field, value) => {
    setBaseParams(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const toggleEditBaseParams = () => {
    setIsEditingBaseParams(!isEditingBaseParams);
  };

  const replaceSpecialChars = (str) => {
    return encodeURIComponent(str);
  };

  const generateUrl = () => {
    let url = `${baseParams.baseUrl}?perspective=${baseParams.perspective}&id=${baseParams.id}&objRef=${baseParams.objRef}&action=${baseParams.action}&format=${baseParams.format}&run.prompt=${baseParams.runPrompt}`;
    
    // Add properties parameters
    if (formData.division) {
      url += `&p_div=${replaceSpecialChars(formData.division)}`;
    }
    if (formData.region) {
      url += `&p_reg=${replaceSpecialChars(formData.region)}`;
    }
    if (formData.country) {
      url += `&p_ctry=${replaceSpecialChars(formData.country)}`;
    }
    
    // Add timeframe parameters
    if (formData.timeFrame) {
      url += `&p_timeframe=${replaceSpecialChars(formData.timeFrame)}`;
    }
    if (formData.currency) {
      url += `&p_currency=${replaceSpecialChars(formData.currency)}`;
    }
    
    // Add custom date range if timeframe is custom
    if (formData.timeFrame === 'Custom') {
      if (formData.customStartDate) {
        url += `&p_startdate=${formData.customStartDate}`;
      }
      if (formData.customEndDate) {
        url += `&p_enddate=${formData.customEndDate}`;
      }
    }
    
    // Add metrics (Col2 parameters)
    formData.selectedMetrics.forEach(metric => {
      url += `&p_Col2=${replaceSpecialChars(metric)}`;
    });
    
    // Add report content
    if (formData.reportContent) {
      url += `&p_RptContent=${replaceSpecialChars(formData.reportContent)}`;
    }
    
    // Add filters
    if (formData.segmentation) {
      url += `&p_segment=${replaceSpecialChars(formData.segmentation)}`;
    }
    if (formData.marketCategory) {
      url += `&p_market=${replaceSpecialChars(formData.marketCategory)}`;
    }
    if (formData.weeklyCut) {
      url += `&p_WC=${replaceSpecialChars(formData.weeklyCut)}`;
    }
    
    // Add LOA/Tiers parameters
    url += `&p_Tiers=${formData.loa}`;
    if (formData.loa === 'Tiers') {
      url += `&p_CT1=${formData.tier1}`;
      url += `&p_CT2=${formData.tier2}`;
      url += `&p_CT3=${formData.tier3}`;
    }
    
    // Add room category
    url += `&p_RmCat=${formData.roomCategory}`;
    
    // Add output format
    const outputFormatMap = {
      'Display': '&run.outputFormat=HTML',
      'Print': '&run.outputFormat=PDF',
      'Export': '&run.outputFormat=spreadsheetML'
    };
    url += outputFormatMap[formData.outputFormat] || outputFormatMap['Display'];
    
    setGeneratedUrl(url);
  };

  const handleRedirect = () => {
    if (generatedUrl) {
      window.open(generatedUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Database className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-900">Cognos DAT1 URL Builder</h1>
          </div>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Configure your Demand Strategy Report parameters to generate a Cognos report URL
          </p>
        </div>

        {/* Base Parameters Configuration */}
        <Card className="shadow-lg border-orange-200">
        <CardHeader className="bg-orange-50">
            <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Base Parameters Configuration</span>
            </div>
            <Button
                variant="outline"
                size="sm"
                onClick={toggleEditBaseParams}
                className="flex items-center space-x-1"
            >
                {isEditingBaseParams ? (
                <>
                    <Save className="w-4 h-4" />
                    <span>Save</span>
                </>
                ) : (
                <>
                    <Edit className="w-4 h-4" />
                    <span>Edit</span>
                </>
                )}
            </Button>
            </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
            {isEditingBaseParams ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                <Label htmlFor="baseUrl">Base URL</Label>
                <Input
                    id="baseUrl"
                    value={baseParams.baseUrl}
                    onChange={(e) => handleBaseParamChange('baseUrl', e.target.value)}
                    placeholder="https://mrdwdev.ca.analytics.ibm.com/bi/"
                />
                </div>

                <div className="space-y-2">
                <Label htmlFor="perspective">Perspective</Label>
                <Input
                    id="perspective"
                    value={baseParams.perspective}
                    onChange={(e) => handleBaseParamChange('perspective', e.target.value)}
                    placeholder="authoring"
                />
                </div>

                <div className="space-y-2">
                <Label htmlFor="action">Action</Label>
                <Input
                    id="action"
                    value={baseParams.action}
                    onChange={(e) => handleBaseParamChange('action', e.target.value)}
                    placeholder="run"
                />
                </div>

                <div className="space-y-2 md:col-span-2">
                <Label htmlFor="id">ID</Label>
                <Input
                    id="id"
                    value={baseParams.id}
                    onChange={(e) => handleBaseParamChange('id', e.target.value)}
                    placeholder="i1F395CEAFE6F4978B5F37832D6E95F7D"
                />
                </div>

                <div className="space-y-2 md:col-span-2">
                <Label htmlFor="objRef">Object Reference</Label>
                <Input
                    id="objRef"
                    value={baseParams.objRef}
                    onChange={(e) => handleBaseParamChange('objRef', e.target.value)}
                    placeholder="i1F395CEAFE6F4978B5F37832D6E95F7D"
                />
                </div>

                <div className="space-y-2">
                <Label htmlFor="format">Format</Label>
                <Input
                    id="format"
                    value={baseParams.format}
                    onChange={(e) => handleBaseParamChange('format', e.target.value)}
                    placeholder="HTML"
                />
                </div>

                <div className="space-y-2">
                <Label htmlFor="runPrompt">Run Prompt</Label>
                <Select
                    value={baseParams.runPrompt}
                    onValueChange={(value) => handleBaseParamChange('runPrompt', value)}
                >
                    <SelectTrigger>
                    <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="false">False</SelectItem>
                    <SelectItem value="true">True</SelectItem>
                    </SelectContent>
                </Select>
                </div>
            </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-600">Base URL</span>
                <span className="text-sm text-slate-900 font-mono bg-slate-50 p-2 rounded break-words">
                    {baseParams.baseUrl}
                </span>
                </div>

                <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-600">Perspective</span>
                <span className="text-sm text-slate-900">{baseParams.perspective}</span>
                </div>

                <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-600">Action</span>
                <span className="text-sm text-slate-900">{baseParams.action}</span>
                </div>

                <div className="flex flex-col md:col-span-2 lg:col-span-3">
                <span className="text-sm font-medium text-slate-600">ID</span>
                <span className="text-sm text-slate-900 font-mono bg-slate-50 p-2 rounded">
                    {baseParams.id}
                </span>
                </div>

                <div className="flex flex-col md:col-span-2 lg:col-span-3">
                <span className="text-sm font-medium text-slate-600">Object Reference</span>
                <span className="text-sm text-slate-900 font-mono bg-slate-50 p-2 rounded">
                    {baseParams.objRef}
                </span>
                </div>

                <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-600">Format</span>
                <span className="text-sm text-slate-900">{baseParams.format}</span>
                </div>

                <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-600">Run Prompt</span>
                <span className="text-sm text-slate-900">{baseParams.runPrompt}</span>
                </div>

                <div className="mt-4 p-3 bg-blue-50 rounded-lg col-span-full">
                <p className="text-sm text-blue-700 mb-2">
                    <strong>Current Base URL:</strong>
                </p>
                <div className="text-sm text-blue-800 font-mono bg-white p-2 rounded border break-words">
                    {baseParams.baseUrl}?perspective={baseParams.perspective}&id={baseParams.id}&objRef={baseParams.objRef}&action={baseParams.action}&format={baseParams.format}&run.prompt={baseParams.runPrompt}
                </div>
                </div>
            </div>
            )}
        </CardContent>
        </Card>


        {/* Properties Section */}
        <Card className="shadow-lg">
          <CardHeader className="bg-blue-50">
            <CardTitle className="flex items-center space-x-2">
              <Settings className="w-5 h-5" />
              <span>Properties Selection</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="division">Division</Label>
                <Select value={formData.division} onValueChange={(value) => handleInputChange('division', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Division" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.divisions.map(div => (
                      <SelectItem key={div.value} value={div.value}>{div.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="region">Region</Label>
                <Select 
                  value={formData.region} 
                  onValueChange={(value) => handleInputChange('region', value)}
                  disabled={!formData.division}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Region" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableRegions.map(reg => (
                      <SelectItem key={reg.value} value={reg.value}>{reg.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="country">Country</Label>
                <Select 
                  value={formData.country} 
                  onValueChange={(value) => handleInputChange('country', value)}
                  disabled={!formData.region}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Country" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCountries.map(country => (
                      <SelectItem key={country.value} value={country.value}>{country.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeframe & Metrics Section */}
        <Card className="shadow-lg">
          <CardHeader className="bg-green-50">
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-5 h-5" />
              <span>Timeframe & Metrics Selection</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="timeFrame">Time Frame</Label>
                <Select value={formData.timeFrame} onValueChange={(value) => handleInputChange('timeFrame', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Time Frame" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.timeFrames.map(tf => (
                      <SelectItem key={tf.value} value={tf.value}>{tf.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select value={formData.currency} onValueChange={(value) => handleInputChange('currency', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.currencies.map(curr => (
                      <SelectItem key={curr.value} value={curr.value}>{curr.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Custom Date Range */}
            {formData.timeFrame === 'Custom' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input 
                    type="date" 
                    value={formData.customStartDate}
                    onChange={(e) => handleInputChange('customStartDate', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input 
                    type="date" 
                    value={formData.customEndDate}
                    onChange={(e) => handleInputChange('customEndDate', e.target.value)}
                  />
                </div>
              </div>
            )}

            <Separator />

            {/* Metrics Selection */}
            <div className="space-y-3">
              <Label className="text-base font-semibold">Select Metrics</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {mockData.metrics.map(metric => (
                  <div key={metric.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={metric.value}
                      checked={formData.selectedMetrics.includes(metric.value)}
                      onCheckedChange={() => handleMetricToggle(metric.value)}
                    />
                    <Label htmlFor={metric.value} className="text-sm cursor-pointer">{metric.text}</Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reportContent">Report Content</Label>
              <Select value={formData.reportContent} onValueChange={(value) => handleInputChange('reportContent', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockData.reportContents.map(rc => (
                    <SelectItem key={rc.value} value={rc.value}>{rc.text}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Filters & Content Section */}
        <Card className="shadow-lg">
          <CardHeader className="bg-purple-50">
            <CardTitle className="flex items-center space-x-2">
              <Filter className="w-5 h-5" />
              <span>Filters & Content Selection</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="segmentation">Segmentation</Label>
                <Select value={formData.segmentation} onValueChange={(value) => handleInputChange('segmentation', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.segmentation.map(seg => (
                      <SelectItem key={seg.value} value={seg.value}>{seg.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="marketCategory">Market Category</Label>
                <Select value={formData.marketCategory} onValueChange={(value) => handleInputChange('marketCategory', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.marketCategory.map(mc => (
                      <SelectItem key={mc.value} value={mc.value}>{mc.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="weeklyCut">Weekly Cut</Label>
                <Select value={formData.weeklyCut} onValueChange={(value) => handleInputChange('weeklyCut', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.weeklyCuts.map(wc => (
                      <SelectItem key={wc.value} value={wc.value}>{wc.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="loa">Length of Advance (LOA)</Label>
                <Select value={formData.loa} onValueChange={(value) => handleInputChange('loa', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockData.loaOptions.map(loa => (
                      <SelectItem key={loa.value} value={loa.value}>{loa.text}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Custom Tiers */}
            {formData.loa === 'Tiers' && (
              <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg">
                <div className="space-y-2">
                  <Label htmlFor="tier1">Tier 1 (Days)</Label>
                  <Input 
                    type="number" 
                    value={formData.tier1}
                    onChange={(e) => handleInputChange('tier1', parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tier2">Tier 2 (Days)</Label>
                  <Input 
                    type="number" 
                    value={formData.tier2}
                    onChange={(e) => handleInputChange('tier2', parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tier3">Tier 3 (Days)</Label>
                  <Input 
                    type="number" 
                    value={formData.tier3}
                    onChange={(e) => handleInputChange('tier3', parseInt(e.target.value) || 0)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="outputFormat">Output Format</Label>
              <Select value={formData.outputFormat} onValueChange={(value) => handleInputChange('outputFormat', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {mockData.outputFormats.map(of => (
                    <SelectItem key={of.value} value={of.value}>{of.text}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Generate URL Section */}
        <Card className="shadow-lg">
          <CardContent className="p-6">
            <div className="space-y-4">
              <Button 
                onClick={generateUrl} 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold"
                size="lg"
              >
                <Link className="w-5 h-5 mr-2" />
                Generate Cognos URL
              </Button>

              {generatedUrl && (
                <div className="space-y-4 p-4 bg-slate-50 rounded-lg border">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="px-3 py-1">Generated URL</Badge>
                  </div>
                  <div className="bg-white p-3 rounded border font-mono text-sm break-all">
                    {generatedUrl}
                  </div>
                  <Button 
                    onClick={handleRedirect}
                    variant="outline"
                    className="w-full"
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Open Report in New Tab
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CognosUrlBuilder;

