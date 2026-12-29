package GSharpWinFormsTemplate

import System.Drawing
import System.Windows.Forms

public class frmMain : Form {
    private var lblPrompt Label
    private var lblCount Label
    private var _button Button
    private var _count int32

    public init() {
        InitializeComponent()
    }

    public func InitializeComponent() {
        this.ClientSize = Size(800, 600)
        this.MaximizeBox = false
        this.Text = "GSharpWinFormsTemplate"
        this.StartPosition = FormStartPosition.CenterScreen
        _count = 0
        lblPrompt = Label()
        lblCount = Label()
        _button = Button()
        
        // lblPrompt
        lblPrompt.Text = `Welcome to G# WinForms Template!
Click to increment the counter.`
        lblPrompt.Location = Point(100, 100)
        lblPrompt.Size = Size(350, 50)
        // lblCount
        lblCount.Text = "You clicked 0 time(s)"
        lblCount.Location = Point(100, 225)
        lblCount.Size = Size(200, 30)
        // _button
        _button.Location = Point(100, 175)
        _button.Size = Size(100, 30)
        _button.Text = "Click me"
        _button.Click += OnButtonClicked

        Controls.Add(lblPrompt)
        Controls.Add(lblCount)
        Controls.Add(_button)
    }

    public func OnButtonClicked(sender Object, e EventArgs) {
        _count++
        lblCount.Text = "You clicked ${_count} time(s)"
    }

    protected override func Dispose(disposing Boolean) void {
        if disposing {
            lblPrompt.Dispose()
            lblCount.Dispose()
            _button.Dispose()
        }
        base.Dispose(disposing)
    }
}
