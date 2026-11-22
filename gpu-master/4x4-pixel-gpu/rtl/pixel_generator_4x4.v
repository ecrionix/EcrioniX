// ============================================================================
// Module Name: pixel_generator_4x4
// Description: Synthesizable 4x4 Pixel GPU Sequential Rasterizer (16 Pixels)
// Series:      GPU Master - Experiment 03
// Platform:    EcrioniX Open Hardware (https://ecrionix.org/gpu-master/4x4-pixel-gpu/)
//
// Generates a 4x4 pixel frame sequentially across 16 clock cycles:
//   Row 0: P0(0,0),  P1(1,0),  P2(2,0),  P3(3,0)
//   Row 1: P4(0,1),  P5(1,1),  P6(2,1),  P7(3,1)
//   Row 2: P8(0,2),  P9(1,2),  P10(2,2), P11(3,2)
//   Row 3: P12(0,3), P13(1,3), P14(2,3), P15(3,3)
//
// 2D Coordinate Mapping:
//   pixel_x = pixel_cnt[1:0]  (Index % 4)
//   pixel_y = pixel_cnt[3:2]  (Index / 4)
// ============================================================================

`timescale 1ns / 1ps

module pixel_generator_4x4 (
    input  wire        clk,
    input  wire        rst,
    input  wire        start,

    // 16 Truecolor RGB Pixel Inputs (Row 0: P0..P3)
    input  wire [7:0]  p0_r,  p0_g,  p0_b,
    input  wire [7:0]  p1_r,  p1_g,  p1_b,
    input  wire [7:0]  p2_r,  p2_g,  p2_b,
    input  wire [7:0]  p3_r,  p3_g,  p3_b,

    // Row 1: P4..P7
    input  wire [7:0]  p4_r,  p4_g,  p4_b,
    input  wire [7:0]  p5_r,  p5_g,  p5_b,
    input  wire [7:0]  p6_r,  p6_g,  p6_b,
    input  wire [7:0]  p7_r,  p7_g,  p7_b,

    // Row 2: P8..P11
    input  wire [7:0]  p8_r,  p8_g,  p8_b,
    input  wire [7:0]  p9_r,  p9_g,  p9_b,
    input  wire [7:0]  p10_r, p10_g, p10_b,
    input  wire [7:0]  p11_r, p11_g, p11_b,

    // Row 3: P12..P15
    input  wire [7:0]  p12_r, p12_g, p12_b,
    input  wire [7:0]  p13_r, p13_g, p13_b,
    input  wire [7:0]  p14_r, p14_g, p14_b,
    input  wire [7:0]  p15_r, p15_g, p15_b,

    // Output Raster Stream Interface
    output reg  [1:0]  pixel_x,
    output reg  [1:0]  pixel_y,
    output reg  [3:0]  pixel_index,
    output reg  [7:0]  red_out,
    output reg  [7:0]  green_out,
    output reg  [7:0]  blue_out,
    output reg         pixel_valid,
    output reg         busy,
    output reg         done
);

    // State Encoding
    localparam STATE_IDLE = 2'b00;
    localparam STATE_GEN  = 2'b01;
    localparam STATE_DONE = 2'b10;

    reg [1:0] state;
    reg [3:0] pixel_cnt;

    // 16-to-1 Multiplexer for Red Channel
    reg [7:0] mux_red;
    always @(*) begin
        case (pixel_cnt)
            4'd0:  mux_red = p0_r;
            4'd1:  mux_red = p1_r;
            4'd2:  mux_red = p2_r;
            4'd3:  mux_red = p3_r;
            4'd4:  mux_red = p4_r;
            4'd5:  mux_red = p5_r;
            4'd6:  mux_red = p6_r;
            4'd7:  mux_red = p7_r;
            4'd8:  mux_red = p8_r;
            4'd9:  mux_red = p9_r;
            4'd10: mux_red = p10_r;
            4'd11: mux_red = p11_r;
            4'd12: mux_red = p12_r;
            4'd13: mux_red = p13_r;
            4'd14: mux_red = p14_r;
            4'd15: mux_red = p15_r;
            default: mux_red = 8'h00;
        endcase
    end

    // 16-to-1 Multiplexer for Green Channel
    reg [7:0] mux_green;
    always @(*) begin
        case (pixel_cnt)
            4'd0:  mux_green = p0_g;
            4'd1:  mux_green = p1_g;
            4'd2:  mux_green = p2_g;
            4'd3:  mux_green = p3_g;
            4'd4:  mux_green = p4_g;
            4'd5:  mux_green = p5_g;
            4'd6:  mux_green = p6_g;
            4'd7:  mux_green = p7_g;
            4'd8:  mux_green = p8_g;
            4'd9:  mux_green = p9_g;
            4'd10: mux_green = p10_g;
            4'd11: mux_green = p11_g;
            4'd12: mux_green = p12_g;
            4'd13: mux_green = p13_g;
            4'd14: mux_green = p14_g;
            4'd15: mux_green = p15_g;
            default: mux_green = 8'h00;
        endcase
    end

    // 16-to-1 Multiplexer for Blue Channel
    reg [7:0] mux_blue;
    always @(*) begin
        case (pixel_cnt)
            4'd0:  mux_blue = p0_b;
            4'd1:  mux_blue = p1_b;
            4'd2:  mux_blue = p2_b;
            4'd3:  mux_blue = p3_b;
            4'd4:  mux_blue = p4_b;
            4'd5:  mux_blue = p5_b;
            4'd6:  mux_blue = p6_b;
            4'd7:  mux_blue = p7_b;
            4'd8:  mux_blue = p8_b;
            4'd9:  mux_blue = p9_b;
            4'd10: mux_blue = p10_b;
            4'd11: mux_blue = p11_b;
            4'd12: mux_blue = p12_b;
            4'd13: mux_blue = p13_b;
            4'd14: mux_blue = p14_b;
            4'd15: mux_blue = p15_b;
            default: mux_blue = 8'h00;
        endcase
    end

    // Sequential Rasterization State Machine
    always @(posedge clk) begin
        if (rst) begin
            state       <= STATE_IDLE;
            pixel_cnt   <= 4'd0;
            pixel_x     <= 2'd0;
            pixel_y     <= 2'd0;
            pixel_index <= 4'd0;
            red_out     <= 8'h00;
            green_out   <= 8'h00;
            blue_out    <= 8'h00;
            pixel_valid <= 1'b0;
            busy        <= 1'b0;
            done        <= 1'b0;
        end else begin
            case (state)
                STATE_IDLE: begin
                    done <= 1'b0;
                    if (start) begin
                        state       <= STATE_GEN;
                        busy        <= 1'b1;
                        pixel_cnt   <= 4'd0;
                        pixel_valid <= 1'b1;
                        // Emit Pixel 0: (0, 0)
                        pixel_x     <= 2'd0;
                        pixel_y     <= 2'd0;
                        pixel_index <= 4'd0;
                        red_out     <= p0_r;
                        green_out   <= p0_g;
                        blue_out    <= p0_b;
                    end else begin
                        pixel_valid <= 1'b0;
                        busy        <= 1'b0;
                    end
                end

                STATE_GEN: begin
                    if (pixel_cnt < 4'd15) begin
                        // Advance to next pixel in scan order
                        pixel_cnt   <= pixel_cnt + 4'd1;
                        pixel_index <= pixel_cnt + 4'd1;
                        // Spatial coordinate decomposition: X = bit[1:0], Y = bit[3:2]
                        pixel_x     <= (pixel_cnt + 4'd1) & 2'b11;
                        pixel_y     <= ((pixel_cnt + 4'd1) >> 2) & 2'b11;

                        // Latch multiplexed RGB for the next pixel index
                        case (pixel_cnt + 4'd1)
                            4'd1:  begin red_out <= p1_r;  green_out <= p1_g;  blue_out <= p1_b;  end
                            4'd2:  begin red_out <= p2_r;  green_out <= p2_g;  blue_out <= p2_b;  end
                            4'd3:  begin red_out <= p3_r;  green_out <= p3_g;  blue_out <= p3_b;  end
                            4'd4:  begin red_out <= p4_r;  green_out <= p4_g;  blue_out <= p4_b;  end
                            4'd5:  begin red_out <= p5_r;  green_out <= p5_g;  blue_out <= p5_b;  end
                            4'd6:  begin red_out <= p6_r;  green_out <= p6_g;  blue_out <= p6_b;  end
                            4'd7:  begin red_out <= p7_r;  green_out <= p7_g;  blue_out <= p7_b;  end
                            4'd8:  begin red_out <= p8_r;  green_out <= p8_g;  blue_out <= p8_b;  end
                            4'd9:  begin red_out <= p9_r;  green_out <= p9_g;  blue_out <= p9_b;  end
                            4'd10: begin red_out <= p10_r; green_out <= p10_g; blue_out <= p10_b; end
                            4'd11: begin red_out <= p11_r; green_out <= p11_g; blue_out <= p11_b; end
                            4'd12: begin red_out <= p12_r; green_out <= p12_g; blue_out <= p12_b; end
                            4'd13: begin red_out <= p13_r; green_out <= p13_g; blue_out <= p13_b; end
                            4'd14: begin red_out <= p14_r; green_out <= p14_g; blue_out <= p14_b; end
                            4'd15: begin red_out <= p15_r; green_out <= p15_g; blue_out <= p15_b; end
                        endcase
                        pixel_valid <= 1'b1;
                    end else begin
                        // Frame scan complete: all 16 pixels emitted!
                        state       <= STATE_DONE;
                        pixel_valid <= 1'b0;
                        busy        <= 1'b0;
                        done        <= 1'b1;
                    end
                end

                STATE_DONE: begin
                    done  <= 1'b0;
                    state <= STATE_IDLE;
                end

                default: begin
                    state <= STATE_IDLE;
                end
            endcase
        end
    end

endmodule
