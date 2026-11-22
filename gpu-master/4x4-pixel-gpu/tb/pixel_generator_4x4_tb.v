// ============================================================================
// Testbench: pixel_generator_4x4_tb
// Description: Comprehensive Self-Checking Verification for 4x4 Pixel GPU (16 Pixels)
// Series:      GPU Master - Experiment 03
// Platform:    EcrioniX Open Hardware (https://ecrionix.org/gpu-master/4x4-pixel-gpu/)
//
// Verifies sequential rasterization of a 4x4 pixel grid (P0 through P15)
// with cycle-accurate timing, spatial coordinates (X, Y), and handshaking.
// ============================================================================

`timescale 1ns / 1ps

module pixel_generator_4x4_tb;

    reg        clk;
    reg        rst;
    reg        start;

    // 16 Truecolor RGB Inputs
    reg [7:0]  p0_r,  p0_g,  p0_b;
    reg [7:0]  p1_r,  p1_g,  p1_b;
    reg [7:0]  p2_r,  p2_g,  p2_b;
    reg [7:0]  p3_r,  p3_g,  p3_b;
    reg [7:0]  p4_r,  p4_g,  p4_b;
    reg [7:0]  p5_r,  p5_g,  p5_b;
    reg [7:0]  p6_r,  p6_g,  p6_b;
    reg [7:0]  p7_r,  p7_g,  p7_b;
    reg [7:0]  p8_r,  p8_g,  p8_b;
    reg [7:0]  p9_r,  p9_g,  p9_b;
    reg [7:0]  p10_r, p10_g, p10_b;
    reg [7:0]  p11_r, p11_g, p11_b;
    reg [7:0]  p12_r, p12_g, p12_b;
    reg [7:0]  p13_r, p13_g, p13_b;
    reg [7:0]  p14_r, p14_g, p14_b;
    reg [7:0]  p15_r, p15_g, p15_b;

    // Outputs
    wire [1:0] pixel_x;
    wire [1:0] pixel_y;
    wire [3:0] pixel_index;
    wire [7:0] red_out;
    wire [7:0] green_out;
    wire [7:0] blue_out;
    wire       pixel_valid;
    wire       busy;
    wire       done;

    integer errors = 0;
    integer tests_passed = 0;
    integer idx;

    // Instantiate Unit Under Test (UUT)
    pixel_generator_4x4 uut (
        .clk        (clk),
        .rst        (rst),
        .start      (start),
        .p0_r(p0_r), .p0_g(p0_g), .p0_b(p0_b),
        .p1_r(p1_r), .p1_g(p1_g), .p1_b(p1_b),
        .p2_r(p2_r), .p2_g(p2_g), .p2_b(p2_b),
        .p3_r(p3_r), .p3_g(p3_g), .p3_b(p3_b),
        .p4_r(p4_r), .p4_g(p4_g), .p4_b(p4_b),
        .p5_r(p5_r), .p5_g(p5_g), .p5_b(p5_b),
        .p6_r(p6_r), .p6_g(p6_g), .p6_b(p6_b),
        .p7_r(p7_r), .p7_g(p7_g), .p7_b(p7_b),
        .p8_r(p8_r), .p8_g(p8_g), .p8_b(p8_b),
        .p9_r(p9_r), .p9_g(p9_g), .p9_b(p9_b),
        .p10_r(p10_r), .p10_g(p10_g), .p10_b(p10_b),
        .p11_r(p11_r), .p11_g(p11_g), .p11_b(p11_b),
        .p12_r(p12_r), .p12_g(p12_g), .p12_b(p12_b),
        .p13_r(p13_r), .p13_g(p13_g), .p13_b(p13_b),
        .p14_r(p14_r), .p14_g(p14_g), .p14_b(p14_b),
        .p15_r(p15_r), .p15_g(p15_g), .p15_b(p15_b),
        .pixel_x    (pixel_x),
        .pixel_y    (pixel_y),
        .pixel_index(pixel_index),
        .red_out    (red_out),
        .green_out  (green_out),
        .blue_out   (blue_out),
        .pixel_valid(pixel_valid),
        .busy       (busy),
        .done       (done)
    );

    // 100MHz clock (10ns period: 5ns HIGH, 5ns LOW)
    always #5 clk = ~clk;

    // Arrays for test validation
    reg [7:0] exp_r [0:15];
    reg [7:0] exp_g [0:15];
    reg [7:0] exp_b [0:15];

    // Verification Task
    task verify_4x4_frame;
        input [160:0] test_name;
        integer k;
        integer exp_x, exp_y;
        begin
            // Stimulus drive on inactive clock edge
            @(negedge clk);
            start = 1;
            @(negedge clk);
            start = 0;

            for (k = 0; k < 16; k = k + 1) begin
                exp_x = k % 4;
                exp_y = k / 4;

                if (pixel_valid === 1'b1 && busy === 1'b1 &&
                    pixel_x === exp_x[1:0] && pixel_y === exp_y[1:0] && pixel_index === k[3:0] &&
                    red_out === exp_r[k] && green_out === exp_g[k] && blue_out === exp_b[k]) begin
                    $display("[PASS] %s - Pixel %0d (X=%0d, Y=%0d) RGB=(%0d,%0d,%0d)", test_name, k, exp_x, exp_y, red_out, green_out, blue_out);
                    tests_passed = tests_passed + 1;
                end else begin
                    $display("[FAIL] %s - Pixel %0d Mismatch! Expected (X=%0d,Y=%0d) RGB=(%0d,%0d,%0d), Got (X=%0d,Y=%0d) RGB=(%0d,%0d,%0d) valid=%b busy=%b",
                             test_name, k, exp_x, exp_y, exp_r[k], exp_g[k], exp_b[k], pixel_x, pixel_y, red_out, green_out, blue_out, pixel_valid, busy);
                    errors = errors + 1;
                end

                if (k < 15) @(negedge clk);
            end

            // Check Cycle 17: Frame Done
            @(negedge clk);
            if (done === 1'b1 && busy === 1'b0 && pixel_valid === 1'b0) begin
                $display("[PASS] %s - Frame Done asserted (done=1, busy=0, valid=0)", test_name);
                tests_passed = tests_passed + 1;
            end else begin
                $display("[FAIL] %s - Frame Done flag failed! Got done=%b, busy=%b, valid=%b", test_name, done, busy, pixel_valid);
                errors = errors + 1;
            end

            // Check Cycle 18: Clean Return to IDLE
            @(negedge clk);
            if (done === 1'b0 && busy === 1'b0 && pixel_valid === 1'b0) begin
                $display("[PASS] %s - Return to IDLE cleanly", test_name);
                tests_passed = tests_passed + 1;
            end else begin
                $display("[FAIL] %s - Failed return to IDLE! Got done=%b, busy=%b", test_name, done, busy);
                errors = errors + 1;
            end
        end
    endtask

    initial begin
        $dumpfile("pixel_4x4.vcd");
        $dumpvars(0, pixel_generator_4x4_tb);

        clk   = 0;
        rst   = 1;
        start = 0;

        $display("==========================================================");
        $display("   STARTING TESTBENCH: 4x4 PIXEL GPU SEQUENTIAL RASTERIZER");
        $display("==========================================================");

        // ----------------------------------------------------
        // TEST 1: Synchronous Reset Check
        // ----------------------------------------------------
        #20;
        @(negedge clk);
        if (pixel_valid === 1'b0 && busy === 1'b0 && done === 1'b0 && pixel_x === 2'd0 && pixel_y === 2'd0 && pixel_index === 4'd0) begin
            $display("[PASS] TEST 1: Synchronous reset initializes all control lines to 0.");
            tests_passed = tests_passed + 1;
        end else begin
            $display("[FAIL] TEST 1: Expected idle state on reset.");
            errors = errors + 1;
        end

        rst = 0;
        #10;

        // ----------------------------------------------------
        // TEST 2: Unique 16-Pixel Palette Test (Scan Order Verification)
        // ----------------------------------------------------
        // Assign 16 distinct RGB colors
        p0_r = 8'd10;  p0_g = 8'd0;   p0_b = 8'd0;    exp_r[0] = p0_r;  exp_g[0] = p0_g;  exp_b[0] = p0_b;
        p1_r = 8'd20;  p1_g = 8'd1;   p1_b = 8'd0;    exp_r[1] = p1_r;  exp_g[1] = p1_g;  exp_b[1] = p1_b;
        p2_r = 8'd30;  p2_g = 8'd2;   p2_b = 8'd0;    exp_r[2] = p2_r;  exp_g[2] = p2_g;  exp_b[2] = p2_b;
        p3_r = 8'd40;  p3_g = 8'd3;   p3_b = 8'd0;    exp_r[3] = p3_r;  exp_g[3] = p3_g;  exp_b[3] = p3_b;
        p4_r = 8'd50;  p4_g = 8'd4;   p4_b = 8'd0;    exp_r[4] = p4_r;  exp_g[4] = p4_g;  exp_b[4] = p4_b;
        p5_r = 8'd60;  p5_g = 8'd5;   p5_b = 8'd0;    exp_r[5] = p5_r;  exp_g[5] = p5_g;  exp_b[5] = p5_b;
        p6_r = 8'd70;  p6_g = 8'd6;   p6_b = 8'd0;    exp_r[6] = p6_r;  exp_g[6] = p6_g;  exp_b[6] = p6_b;
        p7_r = 8'd80;  p7_g = 8'd7;   p7_b = 8'd0;    exp_r[7] = p7_r;  exp_g[7] = p7_g;  exp_b[7] = p7_b;
        p8_r = 8'd90;  p8_g = 8'd8;   p8_b = 8'd0;    exp_r[8] = p8_r;  exp_g[8] = p8_g;  exp_b[8] = p8_b;
        p9_r = 8'd100; p9_g = 8'd9;   p9_b = 8'd0;    exp_r[9] = p9_r;  exp_g[9] = p9_g;  exp_b[9] = p9_b;
        p10_r = 8'd110; p10_g = 8'd10; p10_b = 8'd0;  exp_r[10] = p10_r; exp_g[10] = p10_g; exp_b[10] = p10_b;
        p11_r = 8'd120; p11_g = 8'd11; p11_b = 8'd0;  exp_r[11] = p11_r; exp_g[11] = p11_g; exp_b[11] = p11_b;
        p12_r = 8'd130; p12_g = 8'd12; p12_b = 8'd0;  exp_r[12] = p12_r; exp_g[12] = p12_g; exp_b[12] = p12_b;
        p13_r = 8'd140; p13_g = 8'd13; p13_b = 8'd0;  exp_r[13] = p13_r; exp_g[13] = p13_g; exp_b[13] = p13_b;
        p14_r = 8'd150; p14_g = 8'd14; p14_b = 8'd0;  exp_r[14] = p14_r; exp_g[14] = p14_g; exp_b[14] = p14_b;
        p15_r = 8'd160; p15_g = 8'd15; p15_b = 8'd0;  exp_r[15] = p15_r; exp_g[15] = p15_g; exp_b[15] = p15_b;

        verify_4x4_frame("TEST 2: Unique 16-Pixel Palette");
        #20;

        // ----------------------------------------------------
        // TEST 3: Checkerboard Pattern (Alternating Black & White)
        // ----------------------------------------------------
        for (idx = 0; idx < 16; idx = idx + 1) begin
            // If (X + Y) is even, White; else Black
            if (((idx % 4) + (idx / 4)) % 2 == 0) begin
                exp_r[idx] = 8'd255; exp_g[idx] = 8'd255; exp_b[idx] = 8'd255;
            end else begin
                exp_r[idx] = 8'd0;   exp_g[idx] = 8'd0;   exp_b[idx] = 8'd0;
            end
        end
        p0_r = exp_r[0]; p0_g = exp_g[0]; p0_b = exp_b[0];
        p1_r = exp_r[1]; p1_g = exp_g[1]; p1_b = exp_b[1];
        p2_r = exp_r[2]; p2_g = exp_g[2]; p2_b = exp_b[2];
        p3_r = exp_r[3]; p3_g = exp_g[3]; p3_b = exp_b[3];
        p4_r = exp_r[4]; p4_g = exp_g[4]; p4_b = exp_b[4];
        p5_r = exp_r[5]; p5_g = exp_g[5]; p5_b = exp_b[5];
        p6_r = exp_r[6]; p6_g = exp_g[6]; p6_b = exp_b[6];
        p7_r = exp_r[7]; p7_g = exp_g[7]; p7_b = exp_b[7];
        p8_r = exp_r[8]; p8_g = exp_g[8]; p8_b = exp_b[8];
        p9_r = exp_r[9]; p9_g = exp_g[9]; p9_b = exp_b[9];
        p10_r = exp_r[10]; p10_g = exp_g[10]; p10_b = exp_b[10];
        p11_r = exp_r[11]; p11_g = exp_g[11]; p11_b = exp_b[11];
        p12_r = exp_r[12]; p12_g = exp_g[12]; p12_b = exp_b[12];
        p13_r = exp_r[13]; p13_g = exp_g[13]; p13_b = exp_b[13];
        p14_r = exp_r[14]; p14_g = exp_g[14]; p14_b = exp_b[14];
        p15_r = exp_r[15]; p15_g = exp_g[15]; p15_b = exp_b[15];

        verify_4x4_frame("TEST 3: Checkerboard Pattern");
        #20;

        // ----------------------------------------------------
        // TEST 4: Reset Override During Active Rasterization
        // ----------------------------------------------------
        @(negedge clk);
        start = 1;
        @(negedge clk);
        start = 0;
        // Advance 5 clock cycles into frame (Pixel 4)
        repeat (5) @(negedge clk);

        // Mid-stream abort via synchronous reset
        rst = 1;
        @(negedge clk);
        rst = 0;
        @(negedge clk);

        if (uut.state === 2'b00 && busy === 1'b0 && pixel_valid === 1'b0 && done === 1'b0) begin
            $display("[PASS] TEST 4: Reset override during active rasterization cleanly aborts to IDLE.");
            tests_passed = tests_passed + 1;
        end else begin
            $display("[FAIL] TEST 4: Reset mid-stream abort failed! State=%b, busy=%b, valid=%b", uut.state, busy, pixel_valid);
            errors = errors + 1;
        end

        // ----------------------------------------------------
        // TEST 5: Restart Frame Generation After Abort
        // ----------------------------------------------------
        verify_4x4_frame("TEST 5: Restart After Abort");

        $display("==========================================================");
        $display("   TEST SUMMARY: %0d PASSED, %0d FAILED", tests_passed, errors);
        $display("==========================================================");

        if (errors == 0) begin
            $display("ALL 4x4 PIXEL GPU TESTS PASSED CLEANLY!");
        end else begin
            $display("TESTBENCH COMPLETED WITH %0d ERRORS.", errors);
        end

        #20;
        $finish;
    end

endmodule
