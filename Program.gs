// file: Program.gs
package GSharpWinFormsTemplate

import System.Windows.Forms

internal func Main() {
    Application.SetHighDpiMode(HighDpiMode.SystemAware)
    Application.EnableVisualStyles()
    Application.SetCompatibleTextRenderingDefault(false)
    Application.Run(frmMain())
}