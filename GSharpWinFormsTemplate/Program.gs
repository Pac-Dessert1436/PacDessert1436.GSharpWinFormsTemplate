package GSharpWinFormsTemplate

import System.Windows.Forms

internal func Main() void {
    Application.SetHighDpiMode(HighDpiMode.SystemAware)
    Application.EnableVisualStyles()
    Application.SetCompatibleTextRenderingDefault(false)
    Application.Run(frmMain())
}