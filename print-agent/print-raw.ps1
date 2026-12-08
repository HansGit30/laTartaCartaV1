param([Parameter(Mandatory=$true)][string]$Printer,[Parameter(Mandatory=$true)][string]$Path)
$ErrorActionPreference='Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
public class RawPrint {
 [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)] public class Doc {public string pDocName="La Tarta";public string pOutputFile=null;public string pDatatype="RAW";}
 [DllImport("winspool.drv",EntryPoint="OpenPrinterW",CharSet=CharSet.Unicode,SetLastError=true)] static extern bool OpenPrinter(string n,out IntPtr h,IntPtr d);
 [DllImport("winspool.drv",EntryPoint="StartDocPrinterW",CharSet=CharSet.Unicode,SetLastError=true)] static extern int StartDocPrinter(IntPtr h,int l,[In] Doc d);
 [DllImport("winspool.drv",SetLastError=true)] static extern bool StartPagePrinter(IntPtr h);
 [DllImport("winspool.drv",SetLastError=true)] static extern bool WritePrinter(IntPtr h,byte[] b,int n,out int w);
 [DllImport("winspool.drv",SetLastError=true)] static extern bool EndPagePrinter(IntPtr h);
 [DllImport("winspool.drv",SetLastError=true)] static extern bool EndDocPrinter(IntPtr h);
 [DllImport("winspool.drv")] static extern bool ClosePrinter(IntPtr h);
 [DllImport("winspool.drv",SetLastError=true)] static extern bool AbortPrinter(IntPtr h);
 static void Fail(){throw new System.ComponentModel.Win32Exception(Marshal.GetLastWin32Error());}
 public static void Send(string n,byte[] b){IntPtr h;if(!OpenPrinter(n,out h,IntPtr.Zero))Fail();try{if(StartDocPrinter(h,1,new Doc())==0)Fail();try{if(!StartPagePrinter(h))Fail();int w;if(!WritePrinter(h,b,b.Length,out w)||w!=b.Length)Fail();if(!EndPagePrinter(h))Fail();if(!EndDocPrinter(h))Fail();}catch{AbortPrinter(h);throw;}}finally{ClosePrinter(h);}}
}
'@
[RawPrint]::Send($Printer,[IO.File]::ReadAllBytes($Path))
