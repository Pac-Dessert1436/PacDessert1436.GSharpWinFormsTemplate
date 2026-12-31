package GSharpWinFormsTemplate

import System.Drawing
import System.Windows.Forms

public class frmMain : Form {
    private var lblPrompt Label?
    private var lblCount Label?
    private var btnClickMe Button?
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
        btnClickMe = Button()

        if let label = lblPrompt {
            label.Text = `Welcome to G# WinForms Template!
Click to increment the counter.`
            label.Location = Point(100, 100)
            label.Size = Size(350, 50)
            Controls.Add(label)
        }

        if let label = lblCount {
            label.Text = "You clicked 0 time(s)"
            label.Location = Point(100, 225)
            label.Size = Size(200, 30)
            Controls.Add(label)
        }

        if let button = btnClickMe {
            button.Location = Point(100, 175)
            button.Size = Size(100, 30)
            button.Text = "Click me"
            button.Click += OnButtonClicked
            Controls.Add(button)
        }
    }

    public func OnButtonClicked(sender Object, e EventArgs) {
        _count++
        if let label = lblCount {
            label.Text = "You clicked ${_count} time(s)"
        }
    }

    protected override func Dispose(disposing Boolean) void {
        if disposing {
            lblPrompt?.Dispose()
            lblCount?.Dispose()
            btnClickMe?.Dispose()
        }
        base.Dispose(disposing)
    }
}
